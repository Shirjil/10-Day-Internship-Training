"""Core Python topics. Run: python3 basics.py"""


def grade(score):
    """Conditions: turn a 0-100 score into a letter."""
    if not 0 <= score <= 100:
        raise ValueError("score must be 0..100")
    if score >= 80:
        return "A"
    return "B" if score >= 60 else "C"


def total(numbers):
    """Loop and accumulate."""
    result = 0
    for number in numbers:
        result += number
    return result


def even_squares(numbers):
    """List comprehension."""
    return [n * n for n in numbers if n % 2 == 0]


def sort_by_score(scores):
    """Lambda as a sort key; scores is a dict of name -> score."""
    return sorted(scores.items(), key=lambda pair: pair[1], reverse=True)


def save_and_read(path, lines):
    """File handling: 'with' closes the file even if an error occurs."""
    with open(path, "w", encoding="utf-8") as file:
        file.write("\n".join(lines))
    with open(path, encoding="utf-8") as file:
        return file.read().splitlines()


if __name__ == "__main__":
    name, age, active = "Asha", 21, True       # str, int, bool
    subjects = ["Python", "Git"]               # list: ordered, changeable
    point = (3, 4)                             # tuple: fixed
    tags = {"ai", "web", "ai"}                 # set: unique values
    marks = {"Asha": 91, "Ravi": 72}           # dict: key -> value
    print(name, age, active, subjects, point, sorted(tags))
    print({who: grade(score) for who, score in marks.items()})
    print(total([1, 2, 3]), even_squares([1, 2, 3, 4]))
    print(sort_by_score(marks))
    try:
        grade(150)
    except ValueError as error:
        print("Error:", error)
