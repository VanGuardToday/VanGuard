#!/usr/bin/env python3
"""Replace the old project name with VanGuard in file contents and paths."""
import os
import sys

ROOT = sys.argv[1] if len(sys.argv) > 1 else "."
SKIP_DIRS = {".git", "node_modules", "target", "dist", "build", ".next", ".turbo"}

# Order matters: longest / most specific first.
REPLACEMENTS = [
    ("VANGUARD", "VANGUARD"),
    ("VanGuard", "VanGuard"),
    ("Vanguard", "Vanguard"),
    ("vanguard", "vanguard"),
]


def replace(text):
    for old, new in REPLACEMENTS:
        text = text.replace(old, new)
    return text


def is_binary(data):
    if b"\x00" in data:
        return True
    try:
        data.decode("utf-8")
        return False
    except UnicodeDecodeError:
        return True


def main():
    changed = 0
    renames = []
    for dirpath, dirnames, filenames in os.walk(ROOT):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS]
        for name in list(dirnames) + filenames:
            if any(old in name for old, _ in REPLACEMENTS):
                renames.append(os.path.join(dirpath, name))
        for name in filenames:
            path = os.path.join(dirpath, name)
            if os.path.islink(path):
                continue
            try:
                with open(path, "rb") as f:
                    data = f.read()
            except OSError:
                continue
            if is_binary(data):
                continue
            text = data.decode("utf-8")
            new_text = replace(text)
            if new_text != text:
                with open(path, "w", encoding="utf-8", newline="") as f:
                    f.write(new_text)
                changed += 1

    # Rename from deepest to shallowest so parents are renamed last.
    for path in sorted(renames, key=lambda p: p.count(os.sep), reverse=True):
        new_path = os.path.join(os.path.dirname(path), replace(os.path.basename(path)))
        if os.path.exists(new_path) and new_path != path:
            print("SKIP existing:", new_path)
            continue
        os.rename(path, new_path)
        print("renamed:", path, "->", new_path)

    print(f"content files changed: {changed}")
    print(f"paths renamed: {len(renames)}")


if __name__ == "__main__":
    main()
