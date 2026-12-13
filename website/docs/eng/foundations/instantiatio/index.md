# Instantiatio

You ask someone to design a bicycle. When have you achieved what you set out to do? When the drawings are ready? When someone has built and tested the first prototype? When you’ve been riding it to work for a month?

Each answer makes sense for a different intention. Your answer determines what work lies ahead, how much of it you can delegate to AI and how you’ll know when the job is done.

**Instantiatio** is a research programme exploring how human intent takes shape in a working result. Its central idea is **AI-native-first**. People decide what is worth doing and can entrust AI with organizing and carrying out engineering work.

[Read all five chapters](https://github.com/instantiatio/ewr/blob/main/foundations/eng/instantiatio.md)

## How did a language model get into the workshop? {#symbols}

How can a machine trained on text help build a bicycle?

Long before anyone cuts the first tube for the frame, much of the bicycle already exists in requirements, drawings, calculations, specifications and manufacturing instructions. These let people agree on what to make, how to make it and to what tolerances. Change one dimension on a drawing and the workshop may have to cut the tubes differently.

We learned long ago to give our intentions a form we can share, debate, test and revise. Code, equations, contracts, drawings, rules and models make up the **Cognitive Shell**, the external world of signs through which we organize our activities together.

Sometimes an idea takes shape on paper. Try picturing how you would manoeuvre a bicycle around a tight turn on a stair landing. Now draw the landing and place a bicycle outline over it at the same scale. A question leaps out that you might have missed when comparing frame dimensions with stair width. Where will the handlebars swing as you turn?

A language model can compare requirements with specifications, spot a missing dimension and write a program to calculate clearance. With access to tools, AI can run the calculation and use the result to decide what to do next. For centuries, people have worked out their ideas in this symbolic world. Now it has a new interpreter.

## From intent to an assignment {#from-intent-to-an-assignment}

“Design a bicycle” is a short request. For city streets or mountain trails? A child or an adult? A production run or a single bike built for one rider?

Suppose you want to cycle to work regularly and keep your commute as short as possible. You discuss the route with AI and compare options. Asked about storage, you explain that you’ll have to carry the bike up three floors every evening. The building has no lift. The staircase has just become part of the design problem.

We call the system of “me + my AI + memory + tools” a **Cognitive Symbiote**. In one mode, we think together with AI. A question that comes up in conversation changes our understanding of the problem. In the other, we delegate part of the work to AI and give it discretion over how to proceed within agreed limits.

We call these modes **S3** and **S4**. In S3 we discovered why the stairs matter. In S4 we can ask an agent to compare designs using drawings and measurements of the stairwell. If making the bike easy to carry means giving up something you care about, we have a reason to return to the conversation.

When did the new requirement emerge? You knew all along which floor you lived on. AI could have suggested dozens of storage options. It may have taken that conversation to see that you should time the journey right up to your front door. Sometimes the most useful outcome of thinking together is a question neither party set out to ask.

## What changes when you add a luggage rack? {#keep-the-whole-system-in-view}

The measurements are on your phone. The designer has the drawing. The decision on handlebar width is buried in a message thread. Yesterday you agreed to add a luggage rack. How will the agent know which version of the bicycle it’s checking?

Independent work calls for a **model of the result**. It connects the purpose of the bicycle to its requirements, design, decisions and checks. A rack extending beyond the rear wheel may need more clearance to turn on the landing. Yesterday’s decision could invalidate a perfectly sound calculation.

It helps to distinguish memory from context. Project memory holds earlier versions, the history of decisions and what we’ve learned. To check the turn, we need to bring the current drawing with the rack, landing dimensions and carrying conditions into the working context. The debate about frame colour can wait.

## Who organizes the work? {#organize-the-path-as-well-as-the-operations}

“Check whether I can get this bike upstairs” leaves the method open. The agent can establish which measurements are available, ask for missing ones, build a geometric model and find where the handlebars would hit the wall. Now we can try a design change or model a different way of carrying the bike.

Some of the intellectual work lies in the transitions. Who notices when a calculation needs repeating? Who chooses a check and decides which question to ask next? When AI handles these transitions, people can spend less time coordinating handovers between tools and specialists.

**Instantiatio** is the process by which an intention unfolds, through a model and through activity, into a working result we can test. Software gives us a particularly clear view of it. An agent can change code, run the program, spot an error and test a fix immediately. In a workshop, weeks might pass between revising a drawing and testing a prototype. Materials, manufacturing and people’s time still have a cost.

## Reality has a veto {#execution-depends-on-the-world-being-changed}

Suppose the calculation says the bike will fit. Three programs agree. How much support does that give us if all three used the same floor plan and whoever drew it left out the handrail?

The check itself needs checking. A measurement on site can disprove the plan. Trying the finished bike on the stairs may reveal that you have to lift it over the handrail at the turn. It fits. Would you want to do that every evening?

**Text organizes action. Reality tests the text.** The whole system of people and AI grounds our thinking in reality by obtaining independent evidence, finding discrepancies and revising decisions. If the corrected measurement stays in one conversation, the next calculation may repeat the error. So we update the plan. Next time, we can record the handrail’s height and how far it projects when we first measure the stairwell.

## Who chooses what to bring into being? {#human-judgment-and-responsibility}

Suppose you try two bikes. The first takes 18 minutes to ride from work to your building, the second 20. Carrying them upstairs takes six minutes and one minute respectively. Stop the clock at the building entrance and the first bike wins. Stop it at your front door and the second wins, 21 minutes to 24.

Which would you choose? After a week of commuting, the effort of carrying the bike might matter most. Or you might arrange storage downstairs and reconsider the whole choice.

As alternatives get cheaper to generate, the **comparator** grows more important. This is the set of criteria and judgements that lets us distinguish a preferable option from a merely possible one. AI can compare alternatives and question the criteria themselves. It also shapes the choice earlier, when it decides which options to show you.

Imagine you’ve always picked bikes for racing. An assistant familiar with your preferences might filter out slower models in advance. You’d still have the final say. How would you know that the best bike for your daily commute never made the list?

**Human agency is the capacity to set and revise our goals, criteria of choice and limits of delegation.** Sometimes the most valuable thing is to see a discarded alternative and understand why it was discarded. We remain responsible for the consequences of our decisions.

We began by asking how a language model got into the workshop. We ended up asking what’s worth building there. We might have a thousand bicycle designs, time to test two and room at home for one. Where should we direct our attention, time and ingenuity?

## How the ideas connect {#how-the-ideas-connect}

[AI-native-first](/ewr/eng/foundations/ai-native-first/) sets out principles of collaboration and delegation. [System Formation](/ewr/eng/foundations/system-formation/) explains how a system’s purpose and current state guide the choice of work to do next.

[Intellectual Work Engineering](/ewr/eng/foundations/iwe/) explores how organizing work differently with the same model affects quality and total cost. [DEC](/ewr/eng/foundations/dec/) asks when to draw on experience and what to bring to someone’s attention.

[Engineering Work Runtime](/ewr/eng/foundations/ewr/) describes a class of environments where AI can organize and carry out this work. [EWR S34](/ewr/eng/how-iewr-works/) is one such environment. We use it to apply and test the programme’s ideas.

[Try EWR S34](/ewr/eng/try/) · [Foundations](/ewr/eng/foundations/) · [Русский](/ewr/ru/foundations/instantiatio/)
