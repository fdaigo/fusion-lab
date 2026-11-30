import shutil
import sys
from pathlib import Path

preview = Path(__file__).resolve().parent / 'preview'
target = Path(sys.argv[1])
shutil.copytree(preview, target, ignore=shutil.ignore_patterns('materials.json'))
