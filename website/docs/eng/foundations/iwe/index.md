# Intellectual Work Engineering {.iwe-title}

**Intellectual Work Engineering (IWE)** explores how to organize intellectual work by people and AI, from intent to a verified result.

With the same language model, how do task framing, context, methods and checks affect the quality of the result and the total cost of obtaining it?

[Full text of IWE](https://github.com/instantiatio/ewr/blob/main/foundations/eng/intellectual-work-engineering.md)

## From intelligence to intellectual work

Designing a modern processor takes enormous resources. Yet individuals and small teams created the first versions of Winamp and Minecraft. The economics of creating computing power differ from those of creating value with it.

Few can build a large language model. One person can put it to work on a previously unaffordable task.

Intelligence is the capacity to solve problems. Intellectual work puts that capacity to use in pursuit of a goal. To judge the result, we need to know what we set out to change.

## When you are the harness

You need the monthly order total from two files. You describe the task in a chat, save the resulting Python program and run it. If it fails, you paste the error message into the chat and try the revised version.

A *harness* is the environment that builds the model’s working context, connects it to tools and governs how its output is used. Here you decide what to do with each reply and what to tell the model next. **You do much of the work of the harness.**

An agent can open files, run the program and fix errors. Now the program runs smoothly. Is the total correct?

## Two ways of organizing work {#who-decides-what-to-test}

| Technical organization | Intellectual organization |
|---|---|
| Provide access to tools | Determine which tool is needed |
| Provide a repertoire of methods | Choose and adapt a method |
| Retrieve information from memory | Decide which information matters |
| Run tests | Determine what needs to be tested |
| Save the result | Assess its fitness for use |

A single agent environment can support both. The model that wrote the program can decide what to test and how.

Each row represents one uniquely numbered order. The date ranges overlap, so both files can include the same order.

The agent prepares two test files. One lists orders 17 and 18 at 500 rubles each. The other repeats order 17. The correct total is **1,000 rubles**. Adding every row gives 1,500. Counting each distinct amount once gives 500.

Suppose the program returns 1,500. The agent revises it to count each order number once and reruns the test.

## Why does AI need methods?

Try dividing 235,146 by 436 in your head. Now try long division on paper. The method breaks the calculation into simple operations. Paper holds the intermediate results. A few keystrokes suffice on a calculator.

Your abilities have barely changed in a minute. The work has changed considerably.

We can reshape tasks for AI too. Python does the arithmetic. The model decides what to add and how to check it.

## When a method is worth reusing

Should we save the rule “keep one row per order number”? In another file, each row might represent a different item in an order. The rule would discard data.

The method behind the test is worth saving. Establish what a row represents, distinguish duplicates from separate entries and test both cases against a known answer.

Methods that make work more effective through reuse form **methodological capital**. Their value depends partly on the cost of development, maintenance, selection and adaptation.

## Engineering the way we work

**We can ask AI to improve how it organizes its own work.** An agent can trace the error, propose a check for future reports and test when it applies.

A better method could prevent the error in dozens of reports. A faulty instruction could cause it in every one. Changes to the environment must be reversible and checked before anyone saves them. People decide in advance which changes the agent can make independently and which require approval.

## IWE in the Instantiatio programme {#how-iwe-relates-to-the-other-foundations}

[Instantiatio](/ewr/eng/foundations/instantiatio/) tests these ideas in [EWR S34](/ewr/eng/how-iewr-works/). Within the scope of the assignment, AI determines what to do, chooses and applies methods, checks the result and adjusts course as needed. You set the goal and criteria and decide whether to accept the result.

Compare two ways of using the same model. You could design and run the test for the order report yourself or delegate both steps to the agent. How often does each approach catch the error? How much human time and computation does each require to produce an accurate report?

[Engineering Work Runtime](/ewr/eng/foundations/ewr/) describes how such environments work. [DEC](/ewr/eng/foundations/dec/) examines when to draw on past experience and how to check whether it still applies.

**Intellectual capacity is a resource. The organization of intellectual work is the subject of engineering. Creating value is its purpose.**

[Foundations](/ewr/eng/foundations/) · [Русский](/ewr/ru/foundations/iwe/)
