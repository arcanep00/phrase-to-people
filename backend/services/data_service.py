import json
import os

DATA_PATH = os.path.join(os.path.dirname(__file__), "..", "data", "test_dataset.json")


def load_dataset():
    with open(DATA_PATH, "r", encoding="utf-8") as f:
        return json.load(f)


def get_posts():
    data = load_dataset()
    return data["posts"]


def get_commenters():
    data = load_dataset()
    return data["commenters"]
