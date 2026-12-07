"""Coding problems for every Python session.

Each problem is checked against the cases below before it is written into the course.
The cases are the contract. The body is the reference solution.
"""

import json


def P(title, difficulty, prompt, params, body, cases, hints, approach, constraints):
    tests = []
    for args, expected in cases:
        if not isinstance(args, tuple):
            args = (args,)
        tests.append((args, expected))
    if len(tests) < 7:
        raise SystemExit(f"{title} needs 7 cases, has {len(tests)}")
    json.dumps([list(args) for args, _ in tests])
    json.dumps([expected for _, expected in tests])
    return {
        "title": title,
        "difficulty": difficulty,
        "prompt": prompt,
        "params": params,
        "body": body,
        "cases": tests,
        "hints": hints,
        "approach": approach,
        "constraints": constraints,
    }


def _load():
    from python_bank_a import BANK as bank_a
    from python_bank_b import BANK as bank_b
    from python_bank_c import BANK as bank_c

    bank = {}
    bank.update(bank_a)
    bank.update(bank_b)
    bank.update(bank_c)
    return bank


def problems_for(slug, problem):
    bank = _load()
    rows = bank.get(slug)
    if not rows:
        raise SystemExit(f"Missing problems for {slug}")
    built = []
    for item in rows:
        lines = item["body"].strip("\n").split("\n")
        indented = "\n".join(("    " + line) if line else "" for line in lines)
        solution = f"def solve({item['params']}):\n{indented}\n"
        namespace = {}
        exec(solution, namespace)
        tests = []
        for args, expected in item["cases"]:
            got = namespace["solve"](*args)
            if isinstance(got, tuple):
                raise SystemExit(f"{slug} {item['title']} returned a tuple for {args!r}")
            if got != expected:
                raise SystemExit(f"{slug} {item['title']}: {got!r} != {expected!r} for {args!r}")
            json.dumps(got)
            tests.append({"args": list(args), "expected": got})
        built.append(problem(
            item["title"],
            item["difficulty"],
            item["prompt"],
            item["params"],
            item["body"],
            tests,
            item["hints"],
            item["approach"],
            item["constraints"],
        ))
    return built
