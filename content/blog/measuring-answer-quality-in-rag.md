> **Sample article.** Replace this file with your own writing. Metadata lives in `data/blog.json`.

A retrieval-augmented app can get worse silently: a new document format, a prompt tweak or a model upgrade changes answers without any error. A small, regular evaluation catches that.

## Build a small evaluation set

Start with 30 to 50 real questions with known good answers and the documents that support them. Add every answer a user flags as wrong.

## Track three metrics

1. **Retrieval hit rate**: did the supporting document appear in the top results?
2. **Groundedness**: is every claim in the answer backed by a retrieved passage?
3. **Answer correctness**: does the answer match the reference, judged by a person or a grader model with a rubric?

Retrieval failures and generation failures need different fixes, so measure them separately.

## Make it a weekly habit

Run the set on every prompt or model change and once a week regardless. Plot the three numbers over time; a drop points you to the change that caused it.

## Keep a human in the loop

Grader models are useful but not perfect. Review a sample of their judgments each week and adjust the rubric when they disagree with you.
