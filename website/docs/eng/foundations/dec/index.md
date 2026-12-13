# DEC — managing experience and attention {#dec-managing-experience-and-attention}

You and your AI agent once worked out why a crucial condition disappeared from a shortened instruction. You still have the entire conversation. A month later, you ask the agent to shorten another instruction. Who will remember the mistake if you’ve forgotten it yourself?

**Dynamic Engram Control (DEC)** is a conceptual model for managing experience and attention in joint human–AI work. We investigate how an agent might recognize when to draw on experience, check whether a lesson still applies and use it in time to inform a decision.

[Full text of DEC](https://github.com/instantiatio/ewr/blob/main/foundations/eng/dec.md)

## Three directions of attention {#selective-attention}

A shared working context brings a person, their AI, memory and tools together in one system. [Instantiatio](/ewr/eng/foundations/instantiatio/) calls this system the **Cognitive Symbiote**. The person and the agent can share the work of learning from experience. For example, the person might choose which lesson to keep and the agent might later spot an opportunity to use it.

DEC explores how we choose what deserves our attention.

- **To the present.** What is happening today that is worth remembering for future work?
- **To the past.** Which earlier findings could change the decision we face now? What has changed since then?
- **To the person.** Should the agent interrupt now, wait for a better moment or act on its own authority?

## How experience is stored {#how-experience-is-stored}

An early wording of the fourth [AI-native-first principle](/ewr/eng/foundations/ai-native-first/#4-presumption-of-ai-execution-ai-as-the-default-performer), “AI does the work by default”, can suggest we’ve already decided who will do the work. Edition 1.3 leaves the choice open.

> The first option we consider for intellectual work is to assign it to AI.

Suppose the agent can prepare a report but lacks access to the data. Should we assign it the work? First we check its capabilities, tools and authority and assess the costs and risks.

Our discussion yielded both the wording and a way to check other rules when shortening them.

**Apply both the full and the shortened rule to the same case. If they lead to different decisions, find and restore the condition that changed the choice.**

In DEC, **S3S4Memory** is an external long-term memory that stores experience in **engrams**. Here the engram links the check to the original discussion. Shortening a rule is the cue for recall. Whether the check applies depends on whether someone will act on the shorter wording.

The model’s working context needs only the check and the reasons for using it now. The agent can revisit the discussion for details.

## When an earlier finding is worth recalling {#when-an-earlier-finding-is-worth-recalling}

Imagine the agent preparing a quick reference for a development team in a later session. The original rule says “Release the new version once the tests pass and the product owner approves the release.”

The quick reference says “Release the new version once the tests pass.” Which case would you check?

If the tests pass and the product owner approves, both versions agree. What if the tests pass but approval is pending? Under the original rule the team waits. The quick reference gives the go-ahead. The approval requirement needs to go back in.

DEC studies this kind of **cognitive initiative**. In our example the agent recognizes that someone will act on the instructions, recalls the lesson and chooses a case that exposes the omission.

An advertising headline might need no such check. Equipment operating instructions might call for several cases. Even if the method changes, it’s still worth asking what the reader would do if we left these words out.

## When to interrupt {#human-attention}

An agent drafting the quick reference can restore the missing condition itself. Someone about to release the software based on the faulty wording needs to know immediately. A suggestion to review other quick references can wait for a natural break, when the agent can check whether it still matters.

It takes time to recover a train of thought after an interruption. A late warning can cost even more. Timing depends on the consequences of delay and what the agent has authority to do independently.

New cases can refine the cues for recall. If the check repeatedly proves unnecessary for headlines, the agent could propose updating the engram while preserving its link to the original discussion. Today’s work can shape what the agent notices next time.

## What the research tests {#what-the-research-tests}

[Intellectual Work Engineering (IWE)](/ewr/eng/foundations/iwe/) asks how organizing work differently affects quality and total cost with the same model. Does it help if the agent can consult memory on its own initiative?

Ask the agent to shorten the instructions without mentioning the earlier mistake. Keep the same set of engrams and compare runs with and without agent-initiated recall. Repeat the comparison on tasks where the lesson helps and others where applying it would be a mistake.

How often does the agent catch the omission? How often does it run unnecessary checks? How much time, computing power and human attention does it take? **Finding an engram, acting on it and improving the outcome are three distinct events.**

In the experiment described in the 19 November 2026 edition, AI proposes engrams and a person decides which to save. Recall across sessions on the agent’s own initiative is under experimental study. Updating memory autonomously, choosing when to involve a person and transferring experience between agent environments remain research questions.

## DEC in EWR S34 8.0.6 {#dec-in-ewr-s3s4-805}

In an [Engineering Work Runtime](/ewr/eng/foundations/ewr/), experience can guide the next step. In the [System Formation example](/ewr/eng/foundations/system-formation/#one-symptom-different-necessary-work), a useful reminder would be to check what happens after someone submits the form.

EWR S34 8.0.6 stores experience as Markdown files in a Memebase folder. External memory starts disconnected. When you connect it, DEC helps the agent find relevant decisions and methods from earlier tasks and check whether they apply to the current one. The agent can propose a new entry and saves it when you confirm or ask directly.

[How to connect memory](/ewr/eng/try/#external-memory) · [How DEC uses an entry](https://github.com/instantiatio/ewr-s34/blob/8.0.6/docs/DEC.md#find-experience)

[Foundations](/ewr/eng/foundations/) · [Русский](/ewr/ru/foundations/dec/)
