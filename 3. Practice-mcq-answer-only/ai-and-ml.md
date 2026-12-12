<!-- TOC START -->
**Table of Contents** — 1 subtopics · 91 questions

MCQ **practice questions** for **AI & Machine Learning** — with answers and explanations. These came from no real exam, so they are kept out of `2. All-previous-year-question/mcq/` and are never counted in the previous-year count reports.

- [Machine Learning & AI Concepts (91)](#machine-learning--ai-concepts-91)

<!-- TOC END -->

---

## Machine Learning & AI Concepts (91)

1. **...... is computer system that can act like or simulate the functioning of the human brain.** *[nipu bhai mcq clouditorg exam]*  
   (a) Neural network  
   (b) Perceptive system  
   (c) Robotics  
   (d) Expert system

   answer: a — Neural network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Neural network.** A neural network is a computer system built to copy the way the human brain works, using many small connected units called *neurons*.

   The human brain has billions of nerve cells (neurons) that pass signals to each other. An **artificial neural network (ANN)** copies this idea in software. Each artificial neuron takes some inputs, multiplies them by *weights* (numbers that show how important each input is), adds them up and passes the result on. The neurons are arranged in layers: an input layer, one or more hidden layers and an output layer. By adjusting the weights during training, the network learns patterns, just as the brain learns from experience.

   **Why the other options are wrong:**

   - (b) *Perceptive system* is not a standard AI term for a brain-like system. Perception means sensing the world (vision, hearing).
   - (c) *Robotics* is about building machines that move and act in the physical world. A robot does not have to work like a brain.
   - (d) An *expert system* copies the **knowledge and decision rules of a human expert** (for example, a doctor), using an if-then rule base. It imitates expertise, not the brain's structure.

   **Remember for the exam:**

   | Term | What it imitates |
   |---|---|
   | Neural network | Structure of the human brain (neurons) |
   | Expert system | Knowledge of a human expert (rules + inference engine) |
   | Fuzzy logic | Human reasoning with partial truth (0 to 1) |
   | Genetic algorithm | Natural selection and evolution |

   - The simplest neural network is the **perceptron** (Frank Rosenblatt, 1958).
   - Deep learning means a neural network with many hidden layers.

   </blockquote>
   </details>

2. **The two most fundamental concerns of AI researchers are:** *[nipu bhai mcq clouditorg exam]*  
   (a) Knowledge Representation and Search  
   (b) Knowledge Representation and Machine learning  
   (c) Search and Expert Systems  
   (d) Robotics and machine learning

   answer: a — Knowledge Representation and Search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Knowledge Representation and Search.** Almost every AI problem needs two things: a way to store what the system knows, and a way to search through possible solutions.

   **Knowledge representation** means storing facts about the world in a form a computer can use for reasoning, for example as logic statements, rules, semantic networks or frames. **Search** means exploring the possible states or moves of a problem to find a path to the goal, for example finding a route on a map or the next move in chess. Classic AI textbooks treat these two as the central concerns of the field: once a problem is represented well, the AI program solves it by searching the space of possible answers.

   **Why the other options are wrong:**

   - (b) Machine learning is an important branch of AI, but it is one application area, not one of the two classic foundations.
   - (c) Expert systems are an application built *on top of* knowledge representation and search.
   - (d) Robotics and machine learning are fields that use AI; they are not its two basic concerns.

   **Remember for the exam:**

   - Knowledge representation methods: **logic** (propositional, first-order predicate), **production rules** (if-then), **semantic networks**, **frames**, **scripts**.
   - Search types: **uninformed** (blind) search such as BFS, DFS, uniform-cost; **informed** (heuristic) search such as greedy best-first, A*.
   - Early successful AI areas: heuristic search, knowledge representation and neural networks.

   </blockquote>
   </details>

3. **...... is a process of achieving a specific goal based on the given knowledge.** *[nipu bhai mcq clouditorg exam]*  
   (a) Problem Representation  
   (b) Automated Reasoning  
   (c) Planning  
   (d) Search

   answer: c — Planning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Planning.** In AI, *planning* means finding a sequence of actions that takes the system from its current state to a desired goal, using the knowledge it has about what each action does.

   A planning agent is given three things: the **initial state** (where it is now), the **goal** (what it wants), and a description of the **actions** it can take (what each action needs and what it changes). From this knowledge it builds a plan, a step-by-step list of actions. For example, a robot that must put a box on a table plans: walk to the box, pick it up, walk to the table, put it down. Classic planning systems include **STRIPS** and **GraphPlan**.

   **Why the other options are wrong:**

   - (a) *Problem representation* is only the first step: describing the problem (states, goal, actions). It does not achieve the goal by itself.
   - (b) *Automated reasoning* uses formal logic to derive new facts or prove statements from given facts. It is about proving, not about reaching a goal through actions.
   - (d) *Search* is a technique that a planner may use inside it, but the process of building an action sequence for a goal from given knowledge is called planning.

   **Remember for the exam:**

   - Plan = ordered sequence of actions from start state to goal state.
   - **STRIPS** (Stanford Research Institute Problem Solver) describes each action with preconditions, an add list and a delete list.
   - **Forward (progression) planning** starts from the initial state; **backward (regression) planning** starts from the goal.
   - Partial-order planning does not fix the order of actions that do not depend on each other.

   </blockquote>
   </details>

4. **Which is not the commonly used programming language for AI?** *[nipu bhai mcq clouditorg exam]*  
   (a) PROLOG  
   (b) Java  
   (c) LISP  
   (d) Java script

   answer: d — Java script  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) JavaScript.** PROLOG, LISP and Java are all well-known languages for building AI systems, while JavaScript is mainly a language for web pages and is not traditionally counted as an AI language.

   - **LISP** (LISt Processing, John McCarthy, 1958) was created for AI. It is good at handling symbols and lists.
   - **PROLOG** (PROgramming in LOGic, 1972) is a logic language. You give it facts and rules, and it answers questions by reasoning over them. It is used for expert systems and natural language processing.
   - **Java** is a general-purpose language, but it is widely used for AI and machine learning tools, for example Weka and Deeplearning4j, because it is portable and fast.
   - **JavaScript** runs mainly in web browsers to make pages interactive. Libraries like TensorFlow.js exist, but it is not one of the commonly listed AI languages.

   **Why the other options are wrong:**

   - (a) PROLOG is a classic AI language.
   - (b) Java is commonly used for AI applications.
   - (c) LISP is the oldest AI language still in use.

   Note: in the original version of this question the odd option is often **Perl**; the same reasoning applies.

   **Remember for the exam:**

   | Language | AI link |
   |---|---|
   | LISP | First AI language, by John McCarthy (1958) |
   | PROLOG | Logic programming, by Alain Colmerauer (1972) |
   | Python | Most popular today (TensorFlow, PyTorch, scikit-learn) |
   | R | Statistics and data analysis |
   | Java | Weka, Deeplearning4j, large enterprise AI |

   </blockquote>
   </details>

5. **Who coined the term 'Artificial Intelligence' in 1956?** *[nipu bhai mcq clouditorg exam]*  
   (a) Charles Babbage  
   (b) John McCarthy  
   (c) Alan Turing  
   (d) Dennis Ritchie

   answer: b — John McCarthy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) John McCarthy.** John McCarthy introduced the term "Artificial Intelligence" for the Dartmouth Summer Research Project, held in 1956, which is seen as the birth of AI as a field.

   McCarthy wrote the proposal for this workshop in 1955 with Marvin Minsky, Nathaniel Rochester and Claude Shannon. He defined AI as "the science and engineering of making intelligent machines". He also created the **LISP** programming language in 1958, which became the main AI language for decades. For this work he is called the **father of AI**.

   **Why the other options are wrong:**

   - (a) Charles Babbage designed the Analytical Engine in the 1830s. He is the *father of the computer*.
   - (c) Alan Turing proposed the **Turing Test** (1950) and the idea of a universal machine, but he did not coin the term AI. He died in 1954.
   - (d) Dennis Ritchie created the **C language** and co-created UNIX.

   **Remember for the exam:**

   | Person | Known for |
   |---|---|
   | John McCarthy | Coined "AI" (Dartmouth, 1956), LISP, father of AI |
   | Alan Turing | Turing Test, paper "Computing Machinery and Intelligence" (1950) |
   | Marvin Minsky | Co-founder of the MIT AI Lab |
   | Allen Newell & Herbert Simon | Logic Theorist, the first AI program (1956) |
   | Geoffrey Hinton | Backpropagation, "godfather of deep learning" |

   </blockquote>
   </details>

6. **The Turing Test is used to evaluate:** *[nipu bhai mcq clouditorg exam]*  
   (a) The memory size of a computer  
   (b) The speed of a processor  
   (c) The accuracy of a compiler  
   (d) A machine's ability to exhibit human-like intelligent behaviour

   answer: d — A machine's ability to exhibit human-like intelligent behaviour  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A machine's ability to exhibit human-like intelligent behaviour.** The Turing Test checks whether a machine can talk so much like a human that a person cannot tell it is a machine.

   Alan Turing proposed this test in 1950 in his paper *"Computing Machinery and Intelligence"*. He called it the **imitation game**. The setup has three players: a human **interrogator** (judge), a human, and a machine. The judge cannot see them and talks to both only by typed text. If the judge cannot reliably say which one is the machine, the machine **passes** the test. The test does not care whether the answers are correct; it only cares whether the behaviour looks human.

   **Why the other options are wrong:**

   - (a) Memory size is a hardware measurement, not a test of intelligence.
   - (b) Processor speed is measured with benchmarks, not with the Turing Test.
   - (c) A compiler's accuracy is checked by compiler test suites, not by the Turing Test.

   **Remember for the exam:**

   - Proposed by **Alan Turing**, **1950**; original name **imitation game**.
   - Three parties: interrogator, human, machine; communication by **text only**.
   - **CAPTCHA** = Completely Automated Public Turing test to tell Computers and Humans Apart; it is a *reverse* Turing Test, because a computer judges whether the user is a human.
   - **Chinese Room** argument (John Searle, 1980) is the famous criticism: passing the test does not prove real understanding.
   - **ELIZA** (1966) was an early chatbot that fooled some users.

   </blockquote>
   </details>

7. **In the A\* search algorithm, the evaluation function is:** *[nipu bhai mcq clouditorg exam], [Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) f(n) = g(n) + h(n)  
   (b) f(n) = g(n) x h(n)  
   (c) f(n) = g(n) - h(n)  
   (d) f(n) = h(n) only

   answer: a — f(n) = g(n) + h(n)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) f(n) = g(n) + h(n).** A* scores each node by adding the cost already paid to reach it and the estimated cost still needed to reach the goal.

   **A\* search** is an *informed* (heuristic) search algorithm. It finds a low-cost path from a start node to a goal node. For every node `n` it computes:

   - **g(n)** = actual cost of the path from the start node to `n`.
   - **h(n)** = *heuristic* cost, a smart guess of the cost from `n` to the goal (for example, straight-line distance on a map).
   - **f(n) = g(n) + h(n)** = estimated total cost of the best path that passes through `n`.

   A* keeps an **open list** of nodes waiting to be explored and always expands the node with the **smallest f(n)**. If the heuristic is **admissible** (it never overestimates the real remaining cost), A* is guaranteed to find the optimal (cheapest) path.

   **Why the other options are wrong:**

   - (b) Multiplying g and h has no meaning as a path cost.
   - (c) Subtracting h would reward nodes that are far from the goal.
   - (d) Using **h(n) only** is **greedy best-first search**, not A*. It is fast but not always optimal.

   **Remember for the exam:**

   | Algorithm | Evaluation function |
   |---|---|
   | Uniform-cost search / Dijkstra | f(n) = g(n) (h = 0) |
   | Greedy best-first search | f(n) = h(n) |
   | A* search | f(n) = g(n) + h(n) |

   - Admissible heuristic → A* is **optimal**; A* is also **complete** on finite graphs.
   - Common heuristics on grids: **Manhattan distance** (4 directions), **Euclidean distance** (any direction).

   </blockquote>
   </details>

8. **Which programming languages are traditionally associated with Artificial Intelligence?** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam One]*  
   (a) HTML and CSS  
   (b) SQL and XML  
   (c) COBOL and FORTRAN  
   (d) LISP and PROLOG

   answer: d — LISP and PROLOG  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) LISP and PROLOG.** These two languages were designed for symbolic AI, where a program works with symbols, facts and rules instead of only numbers.

   - **LISP** (*LISt Processing*) was created by **John McCarthy** in **1958**. Both code and data are written as lists, so a LISP program can easily build and change symbolic expressions. It was the main AI language in the USA for decades.
   - **PROLOG** (*PROgramming in LOGic*) was created by **Alain Colmerauer** in **1972**. You write facts and rules, and PROLOG answers queries by logical reasoning (*backtracking* and *unification*). It was popular in Europe and Japan, and for expert systems.

   **Why the other options are wrong:**

   - (a) HTML and CSS describe the content and style of web pages. They are not programming languages for AI.
   - (b) SQL queries relational databases; XML is a data markup format.
   - (c) COBOL is for business data processing, and FORTRAN is for scientific number crunching.

   **Remember for the exam:**

   | Language | Type | Main use |
   |---|---|---|
   | LISP | Functional | Classic AI, symbol processing |
   | PROLOG | Logic (declarative) | Expert systems, NLP |
   | Python | Multi-paradigm | Modern ML and deep learning |
   | COBOL | Procedural | Business |
   | FORTRAN | Procedural | Scientific computing (first high-level language) |

   - A PROLOG fact looks like `parent(karim, rahim).`; a rule uses `:-` meaning "if".

   </blockquote>
   </details>

9. **Minimax: a MAX root has three MIN children with leaf values [5,3], [6,9] and [1,2]. The value of the root is** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 3  
   (b) 5  
   (c) 9  
   (d) 6

   answer: d — 6  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 6.** Each MIN node takes the smallest leaf below it (3, 6 and 1), and then the MAX root takes the largest of these, which is 6.

   **Minimax** is a game-playing algorithm for two players who take turns, such as chess or tic-tac-toe. One player, **MAX**, tries to get the highest score. The other, **MIN**, tries to make the score as low as possible. Minimax assumes both players play their best. It works from the bottom of the game tree upward: a MIN node takes the **minimum** of its children, and a MAX node takes the **maximum**.

   ![Minimax game tree: a MAX root with two MIN children; the MIN nodes choose the lowest leaf values 3 and 2, and the MAX root chooses 3](images/ai-and-ml-minimax-game-tree.webp)
   *Figure: How minimax backs values up a game tree. Source: GeeksforGeeks.*

   Apply it to this question:

   | MIN node | Leaves | MIN picks |
   |---|---|---|
   | Left | 5, 3 | 3 |
   | Middle | 6, 9 | 6 |
   | Right | 1, 2 | 1 |

   Root (MAX) = max(3, 6, 1) = **6**.

   **Why the other options are wrong:**

   - (a) 3 is only the value of the left MIN node; MAX can do better.
   - (b) 5 is a leaf that MIN would never allow, since MIN picks 3 in that branch.
   - (c) 9 is the largest leaf, but MIN would never let MAX reach it; MIN picks 6 there.

   **Remember for the exam:**

   - Time complexity of minimax: **O(b^d)** (b = branching factor, d = depth); space O(bd) with depth-first search.
   - **Alpha-beta pruning** gives the same answer as minimax but skips branches that cannot change the result. In the best case it cuts the time to **O(b^(d/2))**.
   - Alpha = best value MAX can guarantee so far; beta = best value MIN can guarantee so far; prune when alpha ≥ beta.

   </blockquote>
   </details>

10. **2% of people have a disease. A test has 95% sensitivity and a 4% false-positive rate. P(disease | positive test) is approximately** *[Coaching Exam: Bangladesh Bank Assistant Director (ICT) Final Exam Two]*  
   (a) 32.6%  
   (b) 50%  
   (c) 95%  
   (d) 2%

   answer: a — 32.6%  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 32.6%.** By Bayes' theorem, only about one in three people who test positive actually have the disease, because the disease is rare and false positives are common.

   **Bayes' theorem** updates a probability after we see new evidence:

   $$P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+ \mid D)\,P(D) + P(+ \mid \text{no } D)\,P(\text{no } D)}$$

   Here **sensitivity** = P(positive | disease) = 0.95, and the **false-positive rate** = P(positive | no disease) = 0.04.

   Step 1: True positives = 0.95 × 0.02 = **0.019**

   Step 2: False positives = 0.04 × 0.98 = **0.0392**

   Step 3: All positives = 0.019 + 0.0392 = **0.0582**

   Step 4: P(disease | positive) = 0.019 / 0.0582 ≈ **0.326 = 32.6%**

   Think of 10,000 people: 200 are sick, and 190 of them test positive. Of the 9,800 healthy people, 392 also test positive. So out of 582 positives, only 190 are really sick.

   **Why the other options are wrong:**

   - (b) 50% is a guess with no calculation behind it.
   - (c) 95% is the sensitivity, P(positive | disease), which is the reverse of what is asked. Mixing these two up is the *base-rate fallacy*.
   - (d) 2% is the prior probability before the test result is known.

   **Remember for the exam:**

   | Term | Meaning |
   |---|---|
   | Prior P(D) | Probability before the test |
   | Sensitivity | P(+ given disease) = true positive rate |
   | Specificity | P(− given no disease) = 1 − false-positive rate |
   | Posterior P(D given +) | Probability after a positive result |

   - The rarer the disease, the lower the posterior, even with a good test.
   - **Naive Bayes** classifiers use this theorem.

   </blockquote>
   </details>

11. **Which of the following are valid Machine Learning algorithms?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Linear Regression  
   (b) K-Means Clustering  
   (c) Naive Bayes  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Linear Regression, K-Means Clustering and Naive Bayes are all standard machine learning algorithms; they just belong to different types of learning.

   **Machine learning (ML)** is the part of AI where a computer learns patterns from data instead of being given fixed rules.

   - **Linear Regression** is a *supervised* algorithm. It fits a straight line to labelled data to predict a **continuous number**, such as a house price from its size.
   - **K-Means Clustering** is an *unsupervised* algorithm. It splits unlabelled data into **k groups (clusters)** so that points in one group are close to that group's centre.
   - **Naive Bayes** is a *supervised* **classification** algorithm. It uses Bayes' theorem and assumes the features are independent of each other. It is popular for spam filtering.

   **Why the other options are incomplete:**

   - (a), (b) and (c) are each correct on their own, so choosing just one of them misses the other two valid algorithms.

   **Remember for the exam:**

   | Type | Task | Example algorithms |
   |---|---|---|
   | Supervised | Regression | Linear regression, ridge, lasso |
   | Supervised | Classification | Logistic regression, Naive Bayes, decision tree, k-NN, SVM |
   | Unsupervised | Clustering | K-Means, DBSCAN, hierarchical clustering |
   | Unsupervised | Dimensionality reduction | PCA |
   | Reinforcement | Learning by reward | Q-Learning, SARSA |

   - Despite its name, **logistic regression** is a *classification* algorithm.

   </blockquote>
   </details>

12. **Which learning type uses labeled input-output pairs?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Semi-supervised learning

   answer: a — Supervised learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Supervised learning.** Supervised learning trains a model on **labelled data**, meaning every input comes with the correct output, so the model learns the mapping from input to output.

   A **label** is the right answer attached to a training example. For example, in a spam filter each email (input) is labelled "spam" or "not spam" (output). The model studies many such pairs, like a student learning with a teacher who gives the answers. After training, it can predict the label for a new email it has never seen. Supervised learning has two main tasks: **classification** (predict a category) and **regression** (predict a number).

   **Why the other options are wrong:**

   - (b) Unsupervised learning uses **unlabelled** data and finds hidden patterns or groups on its own.
   - (c) Reinforcement learning has no input-output pairs. An *agent* learns by trying actions and receiving **rewards or penalties**.
   - (d) Semi-supervised learning uses a **small** labelled set plus a **large** unlabelled set, not fully labelled pairs.

   **Remember for the exam:**

   | Learning type | Data | Typical example |
   |---|---|---|
   | Supervised | Labelled | Spam detection, house-price prediction |
   | Unsupervised | Unlabelled | Customer segmentation |
   | Semi-supervised | Few labels + many unlabelled | Image or speech labelling |
   | Reinforcement | Rewards/penalties | Self-driving car, game playing |

   - Classification output = category (discrete); regression output = number (continuous).

   </blockquote>
   </details>

13. **A self-driving car learning through rewards and penalties uses:** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Semi-supervised learning

   answer: c — Reinforcement learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Reinforcement learning.** Learning by trial and error, where good actions earn rewards and bad actions earn penalties, is exactly what reinforcement learning (RL) does.

   In **reinforcement learning**, an **agent** (the learner, here the car's software) acts inside an **environment** (the road). At each moment it sees the **state** (its position, speed, nearby cars), chooses an **action** (brake, turn, speed up), and receives a **reward** (a positive number for safe driving) or a **penalty** (a negative number for hitting something). Over many tries, it learns a **policy**, a rule that tells it the best action in each state, so that the total reward is as large as possible. Nobody gives it the correct answer for each situation; it discovers good behaviour itself.

   **Why the other options are wrong:**

   - (a) Supervised learning needs labelled examples with the correct output for each input, not rewards.
   - (b) Unsupervised learning only finds patterns in unlabelled data; it does not take actions or get rewards.
   - (d) Semi-supervised learning mixes a few labelled and many unlabelled examples; there is still no reward signal.

   **Remember for the exam:**

   - Key RL terms: **agent, environment, state, action, reward, policy**.
   - RL algorithms: **Q-Learning**, **SARSA**, **Deep Q-Network (DQN)**.
   - **Exploration** = trying new actions; **exploitation** = using the best known action.
   - Famous use: **AlphaGo** (game of Go), robotics, game-playing agents, self-driving cars.

   </blockquote>
   </details>

14. **Principal Component Analysis (PCA) is used for:** *[nipu bhai mcq 694], [nipu bhai mcq 699]*  
   (a) Classification  
   (b) Dimensionality reduction  
   (c) Clustering only  
   (d) Reinforcement learning

   answer: b — Dimensionality reduction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Dimensionality reduction.** PCA reduces the number of features (columns) in a dataset while keeping as much of the important information as possible.

   A **feature** is one measured property of the data, such as height or age. When a dataset has very many features, models become slow and can overfit; this is called the *curse of dimensionality*. **Principal Component Analysis (PCA)** is an **unsupervised** method that creates new features called **principal components**. Each component is a combination of the old features. The first component points in the direction where the data **varies the most**, the second covers the next most variation, and so on, with each component at a right angle (uncorrelated) to the others. By keeping only the first few components, we shrink the data with little loss. PCA is also used to plot high-dimensional data in 2D or 3D.

   **Why the other options are wrong:**

   - (a) Classification predicts a category label; PCA does not use labels or predict anything.
   - (c) Clustering groups similar points (for example K-Means); PCA changes the features, it does not form groups.
   - (d) Reinforcement learning learns from rewards; it has nothing to do with PCA.

   **Remember for the exam:**

   - PCA is **unsupervised** and is a **linear** technique.
   - It uses the **covariance matrix** and its **eigenvectors** (directions) and **eigenvalues** (amount of variance).
   - Data should be **standardised** (scaled) before PCA.
   - Other dimensionality reduction methods: **LDA** (supervised), **t-SNE** (for visualisation), autoencoders.

   </blockquote>
   </details>

15. **Max pooling layers in CNN are primarily used to:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) Increase dataset size  
   (b) Reduce spatial dimensions and computation  
   (c) Improve model interpretability  
   (d) Encode categorical features

   answer: b — Reduce spatial dimensions and computation  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reduce spatial dimensions and computation.** Max pooling shrinks the width and height of a feature map by keeping only the largest value in each small window.

   A **CNN** (Convolutional Neural Network) is a neural network used mostly for images. Its convolution layers produce **feature maps**, grids of numbers that show where features like edges appear. A **pooling layer** comes after them. In **max pooling**, a window (often 2×2) slides over the map with a *stride* (step) of 2, and each window is replaced by its maximum value. A 4×4 map becomes 2×2, so there are four times fewer numbers to process.

   ```text
   Input 4x4            Max pooling 2x2, stride 2
   1 3 | 2 9
   5 6 | 1 7      ->     6 9
   ----+----             5 8
   4 2 | 8 6
   3 5 | 7 2
   ```

   This lowers computation and memory, reduces overfitting, and makes the network less sensitive to small shifts of an object in the image. Pooling has **no learnable weights**.

   **Why the other options are wrong:**

   - (a) Increasing dataset size is *data augmentation* (flipping, rotating images), not pooling.
   - (c) Pooling does not explain the model's decisions; tools like Grad-CAM do that.
   - (d) Encoding categories is done by *one-hot* or *label encoding* during data preparation.

   **Remember for the exam:**

   | Pooling type | Output of each window |
   |---|---|
   | Max pooling | Largest value (keeps strongest feature) |
   | Average pooling | Mean value (smoother map) |
   | Global average pooling | One value per whole channel |

   - Output size = (n − f) / s + 1, where n = input size, f = window size, s = stride.

   </blockquote>
   </details>

16. **Over fitting occurs when:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) The model is too simple  
   (b) The model captures noise and performs poorly on unseen data  
   (c) Training data is insufficient  
   (d) Features are scaled incorrectly

   answer: b — The model captures noise and performs poorly on unseen data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The model captures noise and performs poorly on unseen data.** An overfitted model memorises the training data, including its random noise, so it scores very well on training data but badly on new data.

   The goal of machine learning is **generalisation**: doing well on data the model has never seen. **Noise** means random errors or unusual points in the data that do not follow the real pattern. When a model is too complex for the amount of data, it bends itself to fit every training point, noise included. It then looks perfect on training data but fails on test data. Overfitting is linked to **low bias and high variance**: the model's predictions change a lot when the training data changes.

   **Why the other options are wrong:**

   - (a) A model that is too simple causes **underfitting**: it performs poorly on both training and test data.
   - (c) Too little training data is a **cause** that can lead to overfitting, but it is not the definition of overfitting.
   - (d) Wrong feature scaling can slow training or hurt some algorithms (like k-NN), but it is not what overfitting means.

   **Remember for the exam:**

   | | Underfitting | Overfitting |
   |---|---|---|
   | Training error | High | Very low |
   | Test error | High | High |
   | Bias / variance | High bias | High variance |
   | Fix | More complex model, more features | More data, regularisation (L1/L2), dropout, early stopping, pruning, cross-validation |

   - **Dropout** randomly switches off neurons during training to stop a neural network from overfitting.

   </blockquote>
   </details>

17. **In a confusion matrix, precision measures:** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) The proportion of actual positives correctly predicted  
   (b) The proportion of predicted positives that are correct  
   (c) The proportion of negatives predicted correctly  
   (d) The proportion of total predictions correct

   answer: b — The proportion of predicted positives that are correct  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) The proportion of predicted positives that are correct.** Precision = TP / (TP + FP): out of everything the model called positive, how many really were positive.

   A **confusion matrix** is a table that compares a classifier's predictions with the true labels:

   | | Predicted positive | Predicted negative |
   |---|---|---|
   | **Actually positive** | TP (true positive) | FN (false negative) |
   | **Actually negative** | FP (false positive) | TN (true negative) |

   **Precision** looks only at the "Predicted positive" column. If a spam filter marks 100 emails as spam and 90 of them are really spam, precision = 90/100 = 0.9. High precision means few false alarms. It matters when a false positive is costly, for example sending an important email to the spam folder.

   **Why the other options are wrong:**

   - (a) The share of actual positives that were caught is **recall** (sensitivity) = TP / (TP + FN).
   - (c) The share of actual negatives predicted correctly is **specificity** = TN / (TN + FP).
   - (d) The share of all predictions that are correct is **accuracy** = (TP + TN) / total.

   **Remember for the exam:**

   | Metric | Formula |
   |---|---|
   | Accuracy | (TP + TN) / (TP + TN + FP + FN) |
   | Precision | TP / (TP + FP) |
   | Recall (sensitivity, TPR) | TP / (TP + FN) |
   | Specificity (TNR) | TN / (TN + FP) |
   | F1-score | 2 × P × R / (P + R) |

   - FP = **Type I error**; FN = **Type II error**.
   - Recall matters most when missing a positive is dangerous (for example, cancer screening).

   </blockquote>
   </details>

18. **Which technique balances imbalanced datasets by generating synthetic samples?** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) Under sampling  
   (b) SMOTE (Synthetic Minority Over-sampling Technique)  
   (c) Feature scaling  
   (d) PCA

   answer: b — SMOTE (Synthetic Minority Over-sampling Technique)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) SMOTE (Synthetic Minority Over-sampling Technique).** SMOTE balances a dataset by creating new, artificial examples of the minority class.

   A dataset is **imbalanced** when one class has far fewer examples than another, for example 990 normal transactions and only 10 fraud cases. A model trained on it tends to ignore the small (**minority**) class. SMOTE fixes this by **oversampling** the minority class with *synthetic* (newly made) points instead of plain copies:

   - Step 1: Pick a minority-class point.
   - Step 2: Find its *k* nearest minority-class neighbours (k-NN).
   - Step 3: Choose one neighbour and create a new point somewhere on the straight line between the two.

   Because the new points are slightly different from the originals, SMOTE overfits less than simply duplicating rows.

   **Why the other options are wrong:**

   - (a) Undersampling balances the data by **removing** majority-class examples; it creates nothing new.
   - (c) Feature scaling (normalisation, standardisation) puts features on a similar range; it does not change the class counts.
   - (d) PCA reduces the number of features, not the class imbalance.

   **Remember for the exam:**

   | Method | What it does |
   |---|---|
   | Random oversampling | Duplicates minority rows |
   | SMOTE | Interpolates new synthetic minority rows |
   | ADASYN, Borderline-SMOTE | SMOTE variants that focus on hard examples |
   | Random undersampling | Deletes majority rows |
   | Class weights | Penalises mistakes on the minority class more |

   - On imbalanced data, accuracy is misleading; use precision, recall, F1-score or ROC-AUC.
   - Apply SMOTE only to the **training** set, never to the test set.

   </blockquote>
   </details>

19. **LIME explains model predictions by:** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) Creating a simple interpretable model around a single prediction  
   (b) Reducing dataset size  
   (c) Visualizing feature maps  
   (d) Generating synthetic data

   answer: a — Creating a simple interpretable model around a single prediction  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Creating a simple interpretable model around a single prediction.** LIME explains one prediction at a time by fitting a simple model, such as a small linear model, that copies the complex model's behaviour only near that one data point.

   **LIME** stands for **Local Interpretable Model-agnostic Explanations**:

   - *Local* - it explains one prediction, not the whole model.
   - *Interpretable* - the explanation uses a simple model that people can read.
   - *Model-agnostic* - it works with any model (random forest, neural network, and so on), because it only looks at the model's inputs and outputs.

   How it works: LIME takes the input, makes many slightly changed copies of it (for example by switching off some words or image patches), and asks the black-box model to predict each copy. It gives more weight to copies that are closer to the original, then fits a simple linear model to these results. The weights of this simple model show which features pushed the prediction up or down.

   **Why the other options are wrong:**

   - (b) LIME does not shrink the dataset; it creates extra perturbed samples to study the model.
   - (c) Visualising CNN feature maps is a different technique, such as Grad-CAM or activation maps.
   - (d) Generating synthetic data to balance classes is SMOTE; LIME's perturbed samples serve only for explanation.

   **Remember for the exam:**

   | XAI tool | Key idea |
   |---|---|
   | LIME | Local surrogate (simple) model around one prediction |
   | SHAP | Shapley values from game theory; fair share of each feature |
   | Grad-CAM | Heatmap of important image regions in a CNN |
   | Decision tree | Interpretable by design (if-then rules) |

   </blockquote>
   </details>

20. **Grad-CAM is mainly used for:** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Tabular data analysis  
   (b) Highlighting important regions in images in deep learning models  
   (c) Clustering data points  
   (d) Reducing feature dimensions

   answer: b — Highlighting important regions in images in deep learning models  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Highlighting important regions in images in deep learning models.** Grad-CAM draws a heatmap over an image to show which parts made a CNN choose its answer.

   **Grad-CAM** stands for **Gradient-weighted Class Activation Mapping**. It is an *explainable AI* technique for **CNNs** (Convolutional Neural Networks). It works in three steps:

   - Step 1: Take the feature maps of the **last convolutional layer**, which hold high-level information about where objects are.
   - Step 2: Compute the **gradients** (how much the score of the chosen class changes when each feature map changes) and average them to get one importance weight per feature map.
   - Step 3: Add the feature maps using these weights, keep only positive values (ReLU), and scale the result up to the image size as a **heatmap**.

   Red, hot areas show the regions that most supported the prediction. For example, for a "dog" prediction the heatmap should glow over the dog, not the background. This helps check whether a model is looking at the right thing.

   **Why the other options are wrong:**

   - (a) Grad-CAM needs image-like data and a CNN; for tabular data, tools like SHAP or LIME are used.
   - (c) Clustering data points is done by algorithms like K-Means.
   - (d) Reducing feature dimensions is done by PCA or similar methods.

   **Remember for the exam:**

   - Grad-CAM is a generalisation of **CAM**; it needs **no change or retraining** of the CNN.
   - It is **model-specific** (for CNNs), while LIME and SHAP are **model-agnostic**.
   - Limitation: the heatmap is coarse (low resolution).

   </blockquote>
   </details>

21. **Which metric is the harmonic mean of precision and recall?** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Accuracy  
   (b) Recall  
   (c) F1-score  
   (d) Specificity

   answer: c — F1-score  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) F1-score.** The F1-score is the harmonic mean of precision and recall, so it is high only when both of them are high.

   **Precision** = TP / (TP + FP) tells how many predicted positives are correct. **Recall** = TP / (TP + FN) tells how many real positives were found. Often, raising one lowers the other. The F1-score combines them into one number:

   $$F1 = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}}$$

   The **harmonic mean** is pulled towards the smaller value. For example, with precision = 1.0 and recall = 0.5, the simple average is 0.75 but F1 = 2 × 1.0 × 0.5 / 1.5 ≈ **0.67**. So a model cannot get a good F1 by doing well on only one of the two. F1 ranges from 0 (worst) to 1 (best) and is useful on imbalanced datasets, where accuracy can be misleading.

   **Why the other options are wrong:**

   - (a) Accuracy = (TP + TN) / total; it is not built from precision and recall.
   - (b) Recall is one of the two inputs to F1, not their mean.
   - (d) Specificity = TN / (TN + FP), the true negative rate.

   **Remember for the exam:**

   - F1 = 2PR / (P + R); it equals P and R when P = R.
   - **F-beta score** gives recall β times as much importance as precision (F2 favours recall, F0.5 favours precision).
   - On imbalanced data, prefer **F1, precision, recall, ROC-AUC** over plain accuracy.

   </blockquote>
   </details>

22. **Which type of AI learning combines a small amount of labeled data with large unlabeled data?** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Semi-supervised learning  
   (d) Reinforcement learning

   answer: c — Semi-supervised learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Semi-supervised learning.** Semi-supervised learning trains on a small set of labelled examples together with a large set of unlabelled ones.

   Labelling data (for example, marking thousands of medical images as "tumour" or "no tumour") is slow and costly, but unlabelled data is cheap and plentiful. **Semi-supervised learning** sits between supervised and unsupervised learning. A common method is **self-training**: the model first learns from the few labelled examples, then predicts labels for the unlabelled data, adds the predictions it is most confident about as new "pseudo-labels", and trains again. In this way, the unlabelled data helps the model learn the overall shape of the data.

   **Why the other options are wrong:**

   - (a) Supervised learning uses **only labelled** data.
   - (b) Unsupervised learning uses **only unlabelled** data.
   - (d) Reinforcement learning learns from **rewards and penalties**, not from labelled or unlabelled datasets.

   **Remember for the exam:**

   | Type | Labelled data | Unlabelled data |
   |---|---|---|
   | Supervised | All | None |
   | Unsupervised | None | All |
   | Semi-supervised | Small amount | Large amount |
   | Self-supervised | Labels created from the data itself | Yes |

   - Semi-supervised methods: self-training, co-training, label propagation, some GAN-based methods.
   - Uses: speech recognition, web page classification, medical imaging.

   </blockquote>
   </details>

23. **Pretrained models are used because they:** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) Always reduce model accuracy  
   (b) Reduce training time and require less data  
   (c) Replace the need for testing  
   (d) Only work for image classification

   answer: b — Reduce training time and require less data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reduce training time and require less data.** A pretrained model has already learned useful features from a huge dataset, so we only need to adjust it for our task instead of training from scratch.

   A **pretrained model** is a model that someone has already trained on a very large dataset, for example ResNet on millions of ImageNet photos, or BERT and GPT on huge amounts of text. Reusing it for a new but related task is called **transfer learning**. The early layers have already learned general features (edges and shapes for images, grammar and word meaning for text). We keep those layers and train only the last few layers on our small dataset (this keeping is called *freezing*), or gently retrain more layers with a small learning rate (**fine-tuning**). This saves time and computing cost, works with less labelled data, and often gives better accuracy.

   **Why the other options are wrong:**

   - (a) Pretrained models usually **improve** accuracy, especially when our own data is small.
   - (c) Every model still needs testing on new data, pretrained or not.
   - (d) Pretrained models exist for text, speech and more (BERT, GPT, Whisper), not only images.

   **Remember for the exam:**

   | Domain | Famous pretrained models |
   |---|---|
   | Images | VGG, ResNet, Inception, MobileNet |
   | Text (NLP) | BERT, GPT, ELMo |

   - **Feature extraction**: freeze the pretrained layers, train only a new output layer.
   - **Fine-tuning**: unfreeze some layers and retrain them with a small learning rate.
   - Small, similar dataset → freeze more; large or different dataset → fine-tune more.

   </blockquote>
   </details>

24. **Which is considered the branch of Artificial Intelligence?** *[nipu bhai mcq 697], [nipu bhai mcq 689]*  
   (a) Cyber Forensics  
   (b) Machine Learning  
   (c) Network Design  
   (d) Full-stack Developer

   answer: b — Machine Learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Machine Learning.** Machine Learning (ML) is a core branch of AI in which computers learn patterns from data and improve with experience, without being given every rule explicitly.

   **Artificial Intelligence (AI)** is the broad field of making machines do tasks that need human-like intelligence. ML is the part of AI that learns from examples: instead of writing "if the email contains X, mark it spam", we show the system many labelled emails and it learns the rule itself. **Deep Learning** is in turn a branch of ML that uses neural networks with many layers. ML powers prediction, classification and pattern recognition, such as recommendations, fraud detection and face recognition.

   **Why the other options are wrong:**

   - (a) Cyber forensics is a branch of **cyber security**: collecting and analysing digital evidence for investigations.
   - (c) Network design is part of **computer networking**: planning how devices and links are connected.
   - (d) A full-stack developer is a **job role** in web development (front end + back end), not a field of AI.

   **Remember for the exam:**

   - Relationship: **AI ⊃ Machine Learning ⊃ Deep Learning**.
   - Main branches of AI: Machine Learning, Deep Learning, **Natural Language Processing (NLP)**, **Computer Vision**, **Robotics**, **Expert Systems**, **Fuzzy Logic**, **Neural Networks**.
   - Term "Machine Learning" was coined by **Arthur Samuel** (1959), known for his checkers-playing program.

   </blockquote>
   </details>

25. **Customer segmentation without labeled data is an example of:** *[nipu bhai mcq 699], [nipu bhai mcq 693]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Transfer learning

   answer: b — Unsupervised learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Unsupervised learning.** Grouping customers when there are no labels is a **clustering** task, and clustering is a type of unsupervised learning.

   **Customer segmentation** means dividing customers into groups with similar behaviour, for example by how often they shop and how much they spend. Nobody tells the algorithm in advance which group each customer belongs to; that is, the data is **unlabelled**. **Unsupervised learning** finds hidden structure in such data by itself. An algorithm like **K-Means** puts customers who are close to each other in feature space into the same cluster. The business can then target each group differently, for example offering discounts to "occasional buyers".

   **Why the other options are wrong:**

   - (a) Supervised learning needs labelled examples (each customer already tagged with a group), which this case does not have.
   - (c) Reinforcement learning learns actions through rewards and penalties; there is no agent taking actions here.
   - (d) Transfer learning reuses a model trained on one task for another task; it is not about grouping unlabelled data.

   **Remember for the exam:**

   | Unsupervised task | Example algorithms | Example use |
   |---|---|---|
   | Clustering | K-Means, DBSCAN, hierarchical | Customer segmentation |
   | Association rules | Apriori, FP-Growth, Eclat | Market basket analysis ("bread → butter") |
   | Dimensionality reduction | PCA, ICA | Data compression, visualisation |
   | Anomaly detection | Isolation forest | Fraud detection |

   - In K-Means, *k* (number of clusters) must be chosen in advance, often with the **elbow method**.

   </blockquote>
   </details>

26. **Which algorithm is commonly used for image classification in supervised learning?** *[nipu bhai mcq 699], [nipu bhai mcq 693]*  
   (a) Linear regression  
   (b) Decision tree  
   (c) k-Nearest Neighbors (k-NN)  
   (d) All of the above

   answer: c — k-Nearest Neighbors (k-NN)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) k-Nearest Neighbors (k-NN).** k-NN is a classic supervised classification algorithm and the standard first example of an image classifier: it labels a new image with the class of the most similar training images.

   **Image classification** means giving an image a category label, such as "cat" or "dog". This is a **classification** task, so it needs an algorithm whose output is a class. **k-NN** stores all labelled training images. For a new image, it measures the distance (for example, Euclidean distance between pixel or feature values) to every training image, takes the **k closest** ones, and gives the new image the label that most of these neighbours have (a *majority vote*). It is simple and has no real training step, which is why courses use it as the first image-classification baseline.

   **Why the other options are wrong:**

   - (a) **Linear regression** predicts a **continuous number** (like a price), not a class label, so it is not a classification algorithm.
   - (b) A **decision tree** can also classify, so it is a reasonable choice, but k-NN is the algorithm usually named for image classification. This question is loosely written; (c) is the best single answer.
   - (d) "All of the above" is wrong because linear regression is not a classifier.

   **Remember for the exam:**

   - k-NN is a **lazy learner** (no training phase) and **non-parametric**; it works for both classification and regression.
   - Small k → sensitive to noise; large k → smoother but may blur classes. Use an odd k for two classes.
   - Classification algorithms: logistic regression, k-NN, decision tree, random forest, SVM, Naive Bayes.
   - Modern image classification mostly uses **CNNs** (deep learning).

   </blockquote>
   </details>

27. **Which of the following is a reinforcement learning algorithm?** *[nipu bhai mcq 699], [nipu bhai mcq 693]*  
   (a) Q-Learning  
   (b) Linear Regression  
   (c) Logistic Regression  
   (d) K-Means Clustering

   answer: a — Q-Learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Q-Learning.** Q-Learning is a reinforcement learning algorithm in which an agent learns, by trial and error, how good each action is in each state.

   In **reinforcement learning (RL)** an agent acts, gets a reward or penalty, and learns from it. **Q-Learning** keeps a table called the **Q-table**. Each entry Q(s, a) is the expected total future reward of taking action *a* in state *s*. After each step, the agent updates the entry using the reward it got plus the best Q-value of the next state:

   $$Q(s,a) \leftarrow Q(s,a) + \alpha\,[\,r + \gamma \max_{a'} Q(s',a') - Q(s,a)\,]$$

   Here α is the learning rate and γ is the *discount factor* (how much future rewards count). Over time, choosing the action with the highest Q-value in each state gives the best policy. Q-Learning is **model-free** (it does not need a model of the environment) and **off-policy** (it learns the best policy while it may be exploring with a different one).

   **Why the other options are wrong:**

   - (b) Linear Regression is **supervised**; it predicts continuous numbers.
   - (c) Logistic Regression is **supervised**; it is used for classification.
   - (d) K-Means Clustering is **unsupervised**; it groups unlabelled data.

   **Remember for the exam:**

   | RL algorithm | Key point |
   |---|---|
   | Q-Learning | Off-policy, model-free, Q-table |
   | SARSA | On-policy (State-Action-Reward-State-Action) |
   | Deep Q-Network (DQN) | Neural network replaces the Q-table |

   - The update rule is based on the **Bellman equation**.
   - **Epsilon-greedy**: pick a random action with probability ε (explore), otherwise the best action (exploit).

   </blockquote>
   </details>

28. **Which of the following is a generative AI application?** *[nipu bhai mcq 700], [nipu bhai mcq 694]*  
   (a) ChatGPT  
   (b) Random Forest  
   (c) k-Means Clustering  
   (d) Decision Tree

   answer: a — ChatGPT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) ChatGPT.** ChatGPT is a generative AI application because it creates new content, here human-like text, from a prompt.

   **Generative AI** is AI that produces new data such as text, images, audio, video or code that looks like the data it learned from. ChatGPT is built on **GPT** (*Generative Pre-trained Transformer*), a large language model. A **transformer** model generates text one *token* (a word or part of a word) at a time, each time predicting the most likely next token from all the tokens before it. That is how it writes answers, essays and code that did not exist before.

   **Why the other options are wrong:**

   - (b) Random Forest is a group of decision trees used for **classification and regression**; it predicts labels or numbers, it does not create content.
   - (c) k-Means Clustering is **unsupervised**; it only groups existing data points.
   - (d) A Decision Tree is a **classification/regression** model; it makes predictions through if-then rules.

   These three are *discriminative* or analytic models: they sort or group existing data instead of generating new data.

   **Remember for the exam:**

   | Generative AI tool | Generates |
   |---|---|
   | ChatGPT, Gemini, Claude | Text |
   | DALL·E, Midjourney, Stable Diffusion | Images |
   | Sora | Video |
   | GitHub Copilot | Code |

   - Generative model types: **GAN** (generator vs discriminator), **VAE** (variational autoencoder), **transformer**, **diffusion models**.
   - ChatGPT was released by **OpenAI** in November 2022; GPT = Generative Pre-trained Transformer.

   </blockquote>
   </details>

29. **Decision trees are considered interpretable because:** *[nipu bhai mcq 701], [nipu bhai mcq 695]*  
   (a) They use ensemble methods  
   (b) They split data into branches using simple if–then–else rules  
   (c) They require large datasets  
   (d) They are black-box models

   answer: b — They split data into branches using simple if–then–else rules  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) They split data into branches using simple if-then-else rules.** A person can follow the path from the root to a leaf and see exactly which conditions led to the decision.

   A **decision tree** looks like an upside-down tree or a flowchart:

   - The **root node** asks the first question about a feature (for example, "Is income > 50,000?").
   - **Internal nodes** ask further questions.
   - **Branches** are the possible answers.
   - **Leaf nodes** give the final output (a class or a number).

   Each root-to-leaf path is just a chain of if-then-else rules, such as "if income > 50,000 and age > 30 then *Buy*". Because the logic is visible, a decision tree is a **white-box** (interpretable) model. A doctor or bank officer can check and explain its reasoning, which is why trees are valued in explainable AI.

   **Why the other options are wrong:**

   - (a) Ensemble methods (random forest, boosting) combine many trees, which makes them **harder** to interpret, not easier.
   - (c) Needing large datasets has nothing to do with interpretability; a single tree can work on small data.
   - (d) Black-box models (like deep neural networks) are the **opposite** of interpretable.

   **Remember for the exam:**

   - Split criteria: **Gini index** (CART), **entropy / information gain** (ID3), **gain ratio** (C4.5); **MSE** for regression trees.
   - Algorithms: **ID3**, **C4.5**, **CART**.
   - Main weakness: deep trees **overfit**; fixed by **pruning** or limiting depth.
   - Random forest = many trees + majority vote; more accurate but less interpretable.

   </blockquote>
   </details>

30. **Explainable AI (XAI) helps in:** *[nipu bhai mcq 701], [nipu bhai mcq 696]*  
   (a) Making black-box models more transparent and interpretable  
   (b) Increasing training dataset size  
   (c) Removing noise from features  
   (d) Reducing computational requirements

   answer: a — Making black-box models more transparent and interpretable  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Making black-box models more transparent and interpretable.** Explainable AI (XAI) gives methods that show *why* a model made a decision, so people can understand and trust it.

   Many powerful models, such as deep neural networks and large ensembles, are **black boxes**: they give an answer but their internal reasoning is hard for a human to see. **Explainable AI (XAI)** is a set of techniques that open this box. It can show which features mattered most for a prediction, or which part of an image the model looked at. This builds **trust**, helps find **bias** and errors, and supports legal and ethical needs, for example explaining why a bank loan was refused.

   **Why the other options are wrong:**

   - (b) Increasing dataset size is done by data collection or *data augmentation*, not XAI.
   - (c) Removing noise from features is *data cleaning* or *denoising*, a preprocessing step.
   - (d) Reducing computation is done by model compression, pruning or pooling, not by explainability tools.

   **Remember for the exam:**

   | XAI technique | Scope | Idea |
   |---|---|---|
   | LIME | Local (one prediction) | Simple surrogate model near the data point |
   | SHAP | Local and global | Shapley values from game theory |
   | Grad-CAM | Images (CNN) | Heatmap of important regions |
   | Feature importance | Global | Ranks features by influence |
   | ELI5 | Various | Simple, readable explanations |

   - **Interpretable by design** (white-box) models: decision trees, linear regression, rule-based systems.
   - **Model-agnostic** methods (LIME, SHAP) work with any model; **model-specific** ones (Grad-CAM) need a particular kind of model.

   </blockquote>
   </details>

31. **Which of the following produces hypotheses that are easy to read for humans?** *[nipu bhai mcq 702]*  
   (a) Machine Learning  
   (b) ILP  
   (c) First-order logic  
   (d) Propositional logic

   answer: b — ILP  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) ILP.** Inductive Logic Programming (ILP) learns its result as a set of logic rules, and logic rules read almost like plain sentences, so a human can read and check them.

   **Inductive Logic Programming** is a branch of machine learning. It takes three inputs: some *positive examples* (things that are true), some *negative examples* (things that are false) and *background knowledge* (facts we already know). From these, it builds a **hypothesis**, which is a guess at the general rule behind the examples. In ILP the hypothesis is a small logic program, for example:

   ```prolog
   happy(A) :- lego_builder(A), enjoys_lego(A).
   ```

   This says "A is happy if A is a lego builder and A enjoys lego." Anyone can read it. That is why ILP is often used where *explainable AI* is needed. ILP can also learn from very few examples.

   **Why the other options are wrong:**

   - (a) Machine Learning is the whole field. Many ML models, like neural networks, store what they learn as millions of numbers that a human cannot read.
   - (c) First-order logic is a *language* for writing facts and rules. It does not learn or produce hypotheses by itself.
   - (d) Propositional logic is also only a language, and a simpler one than first-order logic.

   **Remember for the exam:**

   | Term | Key point |
   |---|---|
   | ILP | Learns logic rules from examples + background knowledge; output is human-readable |
   | Induction | Going from specific examples to a general rule |
   | Deduction | Going from a general rule to a specific fact |
   | Propositional logic | Whole statements are true or false; no variables |
   | First-order (predicate) logic | Adds objects, predicates, variables and quantifiers (∀, ∃) |
   | Prolog | Logic programming language used to write ILP rules |

   </blockquote>
   </details>

32. **Which ML type uses labeled training data?** *[nipu bhai mcq 765]*  
   (a) Unsupervised learning  
   (b) Reinforcement learning  
   (c) Supervised learning  
   (d) Semi-random learning

   answer: c — Supervised learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Supervised learning.** In supervised learning, every training example comes with the correct answer, called a *label*.

   **Labeled data** means each input is paired with its expected output. For example, the input is a house's size, location and number of rooms, and the label is its price. The model looks at many such pairs and learns the link between input and output. Later, when it sees a new house without a price, it predicts one. It is called "supervised" because the labels act like a teacher who already knows the right answers.

   Supervised learning has two main tasks:

   - **Classification**: the label is a category (spam / not spam).
   - **Regression**: the label is a number (house price).

   **Why the other options are wrong:**

   - (a) Unsupervised learning uses **unlabeled** data. It finds hidden groups or patterns by itself, for example in customer segmentation.
   - (b) Reinforcement learning has no labeled dataset. An agent learns by trial and error, getting a *reward* or *penalty* after each action.
   - (d) "Semi-random learning" is not a real ML type. The real in-between type is **semi-supervised** learning.

   **Remember for the exam:**

   | Type | Data used | Common uses / algorithms |
   |---|---|---|
   | Supervised | Labeled | Classification, regression; Linear Regression, Decision Tree, SVM, KNN |
   | Unsupervised | Unlabeled | Clustering, association; K-Means, Apriori, PCA |
   | Semi-supervised | Small labeled + large unlabeled | Text and image labeling at scale |
   | Reinforcement | Rewards from an environment | Game playing, robots; Q-learning |

   </blockquote>
   </details>

33. **What is the primary goal of Artificial Intelligence?** *[nipu bhai mcq 689], [nipu bhai mcq 692], [nipu bhai mcq 699]*  
   (a) To create systems that require human input to operate  
   (b) To develop systems that simulate human intelligence processes  
   (c) To replace all jobs currently performed by humans  
   (d) To enhance computer processing speeds

   answer: b — To develop systems that simulate human intelligence processes  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To develop systems that simulate human intelligence processes.** AI tries to build computer systems that can do things which normally need a human mind, such as learning, reasoning and solving problems.

   **Artificial Intelligence (AI)** is a branch of computer science. Its main goal is to make machines *think and act intelligently*. To do this, an AI system copies (simulates) the processes of human intelligence:

   - **Learning**: getting knowledge from data or experience.
   - **Reasoning**: using rules to reach conclusions.
   - **Self-correction**: improving its answers over time.
   - **Perception and language**: seeing, hearing and understanding speech or text.

   **Why the other options are wrong:**

   - (a) AI aims for systems that work with *less* human input, not ones that always need a human to operate them.
   - (c) Replacing all human jobs is not the goal of AI. AI is mostly used to help people and automate some tasks.
   - (d) Faster processing speed is a hardware goal. AI is about *intelligent behaviour*, not raw speed.

   **Remember for the exam:**

   - The term *Artificial Intelligence* was coined by **John McCarthy** in **1956** at the **Dartmouth Conference**. He is called the father of AI.
   - **Alan Turing** proposed the **Turing Test** (1950) to check if a machine can act like a human.
   - Types of AI by capability: **Narrow (Weak) AI** → one task only, e.g. Siri; **General (Strong) AI** → human-level thinking on any task; **Super AI** → smarter than humans (still a theory).
   - Main sub-fields: Machine Learning, Natural Language Processing (NLP), Computer Vision, Robotics, Expert Systems.

   </blockquote>
   </details>

34. **What is meant by Artificial Intelligence?** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) A field aiming to make humans more intelligent  
   (b) A field aiming to improve security  
   (c) A field aiming to mine the data  
   (d) A field aiming to develop intelligent machines

   answer: d — A field aiming to develop intelligent machines  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) A field aiming to develop intelligent machines.** Artificial Intelligence is the part of computer science that builds machines which can think, learn and act intelligently.

   An *intelligent machine* is one that can do tasks that normally need human intelligence. Examples are understanding speech, recognising faces, playing chess, translating languages and making decisions. AI does this with methods such as machine learning, search, logic and neural networks. The machine does not need to be a robot; a chatbot or a recommendation program is also an AI system.

   **Why the other options are wrong:**

   - (a) AI makes *machines* intelligent, not humans.
   - (b) Improving security is the job of cyber security. AI can help security, but that is not what AI means.
   - (c) Mining data (finding patterns in large data) is *data mining*. It often uses AI methods, but it is a separate field.

   **Remember for the exam:**

   - **Father of AI:** John McCarthy (coined the term in 1956, Dartmouth Conference; also created LISP).
   - **Turing Test:** Alan Turing, 1950; first called the *Imitation Game*.
   - **AI vs ML vs DL:** Machine Learning is a subset of AI; Deep Learning is a subset of Machine Learning.
   - **Weak (Narrow) AI** does one specific task; **Strong (General) AI** would think like a human on any task.
   - Early AI languages: **LISP** (McCarthy, 1958) and **PROLOG** (logic programming). Today **Python** is the most used.

   </blockquote>
   </details>

35. **What is the main aim of Artificial Intelligence?** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) To solve real-world issues  
   (b) To explain different sorts of intelligence  
   (c) To solve artificial problems  
   (d) To obtain information about scientific causes

   answer: b — To explain different sorts of intelligence  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) To explain different sorts of intelligence.** In the quiz banks this question comes from, the *scientific* aim of AI is to understand and explain the many kinds of intelligence, so that machines can copy them.

   AI has two sides:

   - **Scientific side**: understand how intelligence works — reasoning, learning, seeing, speaking, planning. This means explaining *different sorts of intelligence*.
   - **Engineering side**: use that understanding to build intelligent machines that solve useful problems.

   MCQ banks such as Unacademy and Intellipaat key this exact question to option (b). Note that many textbooks describe AI's goal more simply as "building machines that can think or act intelligently". In the exam, pick (b) when these four options appear.

   **Why the other options are wrong:**

   - (a) Solving real-world issues is a *result* or use of AI, not its main aim as this question frames it.
   - (c) AI works on real problems, not "artificial" ones. This option is a word trap.
   - (d) Finding scientific causes is the job of science in general, not the special aim of AI.

   **Remember for the exam:**

   - Goals of AI usually listed: make machines think like humans, act like humans, think rationally and act rationally (the four views from Russell and Norvig).
   - Other common goals: build expert systems, add human intelligence to machines, learn from data.
   - **What is AI?** → "A field aiming to develop intelligent machines" / "making a machine intelligent".

   </blockquote>
   </details>

36. **Artificial Intelligence is classified into ____ category processes.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) 2  
   (b) 5  
   (c) 3  
   (d) 4

   answer: c — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 3.** The quiz banks group the processes of AI into three categories: **sensing**, **reasoning** and **acting**.

   An AI system works in a loop that has three steps:

   - **Sensing (perception)**: the system takes in data from the world, for example through a camera, microphone or keyboard.
   - **Reasoning (thinking)**: it processes that data, uses its knowledge and decides what to do.
   - **Acting**: it carries out the decision, for example by moving a robot arm, showing an answer or speaking.

   This is the same *perceive → think → act* cycle used to describe an AI agent. The wording "category processes" comes from MCQ banks, not from a standard textbook, but the answer they give is 3.

   **Why the other options are wrong:**

   - (a) 2, (b) 5 and (d) 4 do not match the sensing–reasoning–acting split.

   **Remember for the exam:** "how many types" questions in AI are easy to mix up. Learn this table:

   | Classification | Count | Types |
   |---|---|---|
   | AI processes | 3 | Sensing, reasoning, acting |
   | AI by capability | 3 | Narrow (weak), General (strong), Super |
   | AI by functionality | 4 | Reactive machines, Limited memory, Theory of mind, Self-aware |
   | Machine learning types | 3 | Supervised, unsupervised, reinforcement |
   | Agent types (Russell–Norvig) | 5 | Simple reflex, model-based, goal-based, utility-based, learning |
   | Quantifiers in FOL | 2 | Universal (∀), existential (∃) |

   </blockquote>
   </details>

37. **Which of the following are the proposition symbols in Artificial Intelligence?** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) true, false, and null  
   (b) true  
   (c) false  
   (d) true and false

   answer: d — true and false  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) true and false.** In propositional logic, *True* and *False* are the two fixed proposition symbols, and every proposition must have one of these two values.

   **Propositional logic** is the simplest kind of logic used in AI. A **proposition** is a sentence that is either true or false, like "It is raining." We give each proposition a symbol such as P, Q or R. Besides these, two special symbols always keep the same meaning: **True** (always true) and **False** (always false). There is no third value such as null. Propositions are joined with **connectives** to build bigger sentences.

   **Why the other options are wrong:**

   - (a) *null* is not a truth value in propositional logic. Classical logic has only two values.
   - (b) and (c) Each lists only one of the two symbols, so they are incomplete.

   **Remember for the exam:**

   | Connective | Symbol | Meaning |
   |---|---|---|
   | Negation | ¬ | NOT P |
   | Conjunction | ∧ | P AND Q |
   | Disjunction | ∨ | P OR Q |
   | Implication | → | IF P THEN Q (false only when P is true and Q is false) |
   | Biconditional | ↔ | P IF AND ONLY IF Q |

   - A sentence that is always true is a **tautology**; always false is a **contradiction**.
   - A question ("Where is Rahim?") or a command is **not** a proposition, because it is neither true nor false.
   - Propositional logic cannot use variables or "for all"; for that we need **first-order (predicate) logic**.

   </blockquote>
   </details>

38. **____ is a component of AI.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Training  
   (b) Designing  
   (c) Learning  
   (d) Puzzling

   answer: c — Learning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Learning.** Learning is one of the main components of AI, because it lets a system get better from data and experience instead of being programmed for every case.

   A component of AI is a basic ability that an intelligent system needs. **Learning** means gaining knowledge or skill from examples, experience or feedback. For example, a spam filter learns from emails marked as spam and then catches new spam it has never seen. Without learning, a system can only do what it was told and cannot adapt.

   **Why the other options are wrong:**

   - (a) *Training* is a step in machine learning where a model is fed data. It is a process used to make a model learn, not one of the listed components of AI.
   - (b) *Designing* is a general engineering activity, not an AI component.
   - (d) *Puzzling* is not an AI term at all; it is a distractor.

   **Remember for the exam:** the commonly listed components of AI are

   - **Learning**: improving from data or experience (rote learning, learning by examples, etc.).
   - **Reasoning**: drawing conclusions from facts (deductive and inductive).
   - **Problem solving**: finding a path from the current state to a goal.
   - **Perception**: getting information from the world through sensors (vision, hearing).
   - **Language understanding**: understanding and producing human language (NLP).

   </blockquote>
   </details>

39. **____ was originally called ‘the Imitation game’.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) The Turing Test  
   (b) LISP  
   (c) The Halting Problem  
   (d) None of the above

   answer: a — The Turing Test  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) The Turing Test.** Alan Turing described his test in 1950 as the "Imitation Game", and today we call it the Turing Test.

   In his 1950 paper *Computing Machinery and Intelligence*, Alan Turing asked, "Can machines think?" To answer it, he proposed a game. A human judge chats in text with two hidden players: one is a human, the other is a machine. If the judge cannot reliably tell which one is the machine, the machine is said to show intelligent behaviour. Because the machine tries to *imitate* a human, Turing called it the **Imitation Game**.

   **Why the other options are wrong:**

   - (b) LISP is a programming language created by John McCarthy in 1958. It was never called the Imitation Game.
   - (c) The Halting Problem is a different Turing result (1936). It proves that no program can decide, for every program, whether that program will stop.
   - (d) "None of the above" is wrong because (a) is correct.

   **Remember for the exam:**

   | Fact | Answer |
   |---|---|
   | Turing Test proposed in | 1950 |
   | Paper | *Computing Machinery and Intelligence* |
   | Original name | The Imitation Game |
   | Players | A human judge, a human, and a machine |
   | Reverse Turing Test example | CAPTCHA (a computer tests whether you are human) |
   | Father of AI | John McCarthy (term "AI", 1956) |
   | Father of computer science / theoretical CS | Alan Turing |

   </blockquote>
   </details>

40. **____ are the compositions for Artificial Intelligence Agents.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Only Program  
   (b) Only Architecture  
   (c) Both Program and Architecture  
   (d) None of the above

   answer: c — Both Program and Architecture  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Both Program and Architecture.** In AI an agent is made of two parts, written as the formula **Agent = Architecture + Program**.

   An **AI agent** is anything that senses its environment and acts on it. It has two parts:

   - **Architecture**: the machine the agent runs on. It includes the hardware, the **sensors** (which take input) and the **actuators** (which take action). A robot's body, camera and wheels are its architecture.
   - **Agent program**: the software that decides what to do. It implements the **agent function**, the rule that maps what the agent has seen so far (its *percept sequence*) to an action.

   Neither part works alone. A program with no machine cannot run, and a machine with no program does nothing intelligent.

   **Why the other options are wrong:**

   - (a) A program alone has no body or sensors to interact with the world.
   - (b) An architecture alone has no decision-making logic.
   - (d) "None of the above" is wrong because (c) is correct.

   **Remember for the exam:**

   - **Agent = Architecture + Agent Program**.
   - **Agent function**: maps a percept sequence to an action (abstract idea).
   - **Agent program**: the code that implements the agent function (runs on the architecture).
   - **PEAS** describes an agent's task: **P**erformance measure, **E**nvironment, **A**ctuators, **S**ensors.
   - A **rational agent** chooses the action that is expected to give the best performance measure.

   </blockquote>
   </details>

41. **____ is an example of an Artificial Intelligence Agent.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Human  
   (b) Autonomous spacecraft  
   (c) Robot  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** A human, an autonomous spacecraft and a robot all sense their environment and act on it, so each one fits the definition of an agent.

   An **agent** is anything that *perceives* its environment through **sensors** and *acts* on it through **actuators** (also called effectors). It does not have to be a computer program. What matters is the sense → decide → act loop.

   - **Human**: sensors are eyes, ears, nose, tongue and skin; actuators are hands, legs and mouth.
   - **Robot**: sensors are cameras, infrared range finders and bumpers; actuators are motors, wheels and grippers.
   - **Autonomous spacecraft**: it reads its instruments and decides on its own how to fire thrusters or point antennas, without waiting for commands from Earth.

   **Why the other options are wrong:**

   - (a), (b) and (c) each name only one valid agent. Since all three are agents, "All of the above" is the complete answer.

   **Remember for the exam:**

   | Agent | Sensors | Actuators |
   |---|---|---|
   | Human | Eyes, ears, skin, nose | Hands, legs, mouth |
   | Robot | Camera, infrared, sonar, bumper | Motors, wheels, grippers |
   | Software agent | Keystrokes, file contents, network packets | Screen output, writing files, sending packets |
   | Self-driving car | Camera, GPS, LIDAR, speedometer | Steering, accelerator, brake, horn |

   - A **web crawler** and a **thermostat** are also common examples of agents.

   </blockquote>
   </details>

42. **Who is known as the inventor of Artificial Intelligence?** *[nipu bhai mcq 697], [nipu bhai mcq 689]*  
   (a) Charles Babbage  
   (b) John McCarthy  
   (c) Alan Turing  
   (d) Andrew Ng

   answer: b — John McCarthy  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) John McCarthy.** John McCarthy coined the term "Artificial Intelligence" in 1956 and is known as the father of AI.

   John McCarthy was an American computer scientist. In 1955 he wrote the proposal for a summer workshop at **Dartmouth College**, and it was in this proposal that the words *Artificial Intelligence* first appeared. The **Dartmouth Conference** held in 1956 is seen as the birth of AI as a field of study. In 1958 McCarthy also created **LISP**, which became the main AI programming language for decades. He won the Turing Award in 1971.

   **Why the other options are wrong:**

   - (a) Charles Babbage designed the Analytical Engine in the 1800s. He is the *father of the computer*, not of AI.
   - (c) Alan Turing proposed the Turing Test (1950) and laid the base of computer science, but he did not create the term AI or found the field as McCarthy did.
   - (d) Andrew Ng is a modern machine learning researcher (Coursera, Google Brain). He is famous in ML, not the founder of AI.

   **Remember for the exam:**

   | Person | Known for |
   |---|---|
   | John McCarthy | Father of AI, coined "AI" (1956), created LISP (1958) |
   | Alan Turing | Turing Test / Imitation Game (1950), Turing machine |
   | Charles Babbage | Father of the computer, Analytical Engine |
   | Marvin Minsky | Co-founder of the MIT AI Lab, Dartmouth organiser |
   | Geoffrey Hinton | "Godfather of deep learning", backpropagation |
   | Frank Rosenblatt | Perceptron (1958) |

   </blockquote>
   </details>

43. **____ is the common language for AI.** *[nipu bhai mcq 697], [nipu bhai mcq 690]*  
   (a) Lisp  
   (b) Python  
   (c) PHP  
   (d) Java

   answer: b — Python  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Python.** Today Python is the most widely used language for AI and machine learning, because it is simple and has strong AI libraries.

   Python is easy to read and write, so researchers can test ideas quickly. More importantly, it has ready-made libraries for almost every AI task:

   - **NumPy, Pandas**: handling numbers and data tables.
   - **Scikit-learn**: classic machine learning algorithms.
   - **TensorFlow, PyTorch, Keras**: deep learning and neural networks.
   - **NLTK, spaCy**: natural language processing.

   The MCQ bank this question comes from keys Python. Be careful: older textbooks say **LISP** is "the language of AI", because it was the main AI language from the 1960s to the 1980s. If the options are only LISP, PROLOG, C and so on, choose LISP.

   **Why the other options are wrong:**

   - (a) LISP is the *historic* AI language, but it is no longer the common choice.
   - (c) PHP is a server-side web scripting language. It is not used for AI work.
   - (d) Java is used in some AI tools, but it is not the common language for AI.

   **Remember for the exam:**

   | Language | AI fact |
   |---|---|
   | LISP | Created by John McCarthy (1958); oldest AI language still in use; good at symbol processing |
   | PROLOG | *PROgramming in LOGic*; used for expert systems and logic reasoning |
   | Python | Most popular AI/ML language today |
   | R | Statistics and data analysis |
   | Perl, PHP | Not AI languages; scripting / web |

   </blockquote>
   </details>

44. **Which of the following is not the commonly used  programming language for Artificial Intelligence?** *[nipu bhai mcq 701]*  
   (a) Perl  
   (b) Java  
   (c) PROLOG  
   (d) LISP

   answer: a — Perl  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Perl.** Perl is a general-purpose scripting language used mainly for text processing and system tasks, so it is not a common AI language.

   **Perl** was created by Larry Wall in 1987. It is very good at working with text, for example reading log files or matching patterns with regular expressions. It is also used for system administration scripts. It has no strong link to AI and is not used to build AI systems.

   The other three have a well-known place in AI:

   - **LISP** (1958, John McCarthy) was the first AI language. It handles symbols and lists easily, which fits reasoning tasks.
   - **PROLOG** (1972) means *PROgramming in LOGic*. You write facts and rules, and the system answers questions by reasoning over them. It is used in expert systems.
   - **Java** is used in many AI tools and libraries, such as the Weka machine learning toolkit, and for large AI applications.

   **Why the other options are wrong:**

   - (b) Java, (c) PROLOG and (d) LISP are all used for AI programming, so none of them is the "not used" answer.

   **Remember for the exam:**

   - Oldest AI language: **LISP**. Logic-based AI language: **PROLOG**.
   - Most popular AI language today: **Python**.
   - LISP is a *functional* language; PROLOG is a *logic (declarative)* language.
   - Expert system shells were often written in LISP or PROLOG.

   </blockquote>
   </details>

45. **What is the name of the Artificial Intelligence system developed by Daniel Bobrow?** *[nipu bhai mcq 702]*  
   (a) program known as BACON  
   (b) system known as STUDENT  
   (c) program known as SHRDLU  
   (d) system known as SIMD

   answer: b — system known as STUDENT  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) system known as STUDENT.** Daniel Bobrow wrote STUDENT in 1964 at MIT as his PhD thesis; it could read and solve algebra word problems written in English.

   **STUDENT** was written in **LISP**. It took a word problem from a high-school algebra book, such as a question about the number of customers a shop gets, and turned the English sentences into a set of equations. Then it solved those equations to find the unknown value. If it could not solve them, it asked the user for more information. STUDENT is remembered as one of the first successes in **Natural Language Processing (NLP)**, because it understood a limited kind of English well enough to act on it. Its supervisor was Marvin Minsky.

   **Why the other options are wrong:**

   - (a) BACON is a program by Pat Langley and others that rediscovered scientific laws (like Kepler's law) from data.
   - (c) SHRDLU was built by Terry Winograd (around 1970). It understood English commands about a world of blocks.
   - (d) SIMD means *Single Instruction, Multiple Data*. It is a type of parallel computer architecture, not an AI program.

   **Remember for the exam:**

   | Program | Creator | What it did |
   |---|---|---|
   | STUDENT | Daniel Bobrow (1964) | Solved algebra word problems |
   | ELIZA | Joseph Weizenbaum (1966) | Early chatbot acting as a therapist |
   | SHRDLU | Terry Winograd (~1970) | Understood English in a blocks world |
   | MYCIN | Stanford (1970s) | Expert system for blood infections |
   | DENDRAL | Feigenbaum and others | First expert system; chemistry |
   | Logic Theorist | Newell and Simon (1956) | Proved math theorems; often called the first AI program |

   </blockquote>
   </details>

46. **On which of the following approach A basic line following robot is based?** *[nipu bhai mcq 702]*  
   (a) Applied approach  
   (b) Weak approach  
   (c) Strong approach  
   (d) Cognitive approach

   answer: b — Weak approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Weak approach.** A basic line-following robot does one narrow task by following fixed sensor rules, so it belongs to the *weak AI* approach.

   A **line-following robot** uses light sensors to see a dark line on a white floor. If the line is to the left, it turns left; if it is to the right, it turns right; if it is in the middle, it goes straight. This looks intelligent, but the robot does not understand anything. It only follows simple rules for one job.

   **Weak AI** (also called *Narrow AI*) builds machines that *act* intelligently for a specific task, without real understanding or a mind. **Strong AI** aims for machines that truly think and understand like a human on any task. The line follower clearly fits weak AI. Common MCQ banks (Sanfoundry style sets) key this answer as "Weak Artificial Intelligence approach".

   **Why the other options are wrong:**

   - (a) The applied approach aims to build commercially useful smart systems, such as expert systems. It is not the textbook label for a simple line follower.
   - (c) The strong approach needs real human-like understanding, which a line follower does not have.
   - (d) The cognitive approach uses computers to study how the human mind works. A line follower is not used for that.

   **Remember for the exam:**

   | Approach | Goal | Example |
   |---|---|---|
   | Weak / Narrow AI | Act intelligently on one task | Line follower, Siri, chess program |
   | Strong / General AI | Truly think and understand like a human | Not built yet |
   | Applied AI | Build useful commercial smart systems | Expert systems, security systems |
   | Cognitive AI | Use computers to test theories of the human mind | Models of memory and learning |

   </blockquote>
   </details>

47. **Artificial Intelligence has evolved extremely in all the fields except for ________** *[nipu bhai mcq 702]*  
   (a) Web mining  
   (b) Construction of plans in real time dynamic systems  
   (c) Understanding natural language robustly  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** The standard MCQ answer says AI had not yet fully mastered any of the three listed tasks, so all three are the "except" fields.

   This question comes from older AI MCQ sets, where the same idea is also asked as "The following task(s) Artificial Intelligence could not do yet". The three tasks listed were seen as hard problems:

   - **Web mining**: finding useful patterns from the huge, messy and fast-changing data on the web.
   - **Constructing plans in real-time dynamic systems**: making plans while the world keeps changing, for example a robot planning a path while people walk around it. The plan must be made fast and changed often.
   - **Understanding natural language robustly**: understanding any human sentence, with slang, mistakes and hidden meaning, as well as a person does.

   At the time these questions were written, AI could do each of these only partly. So the keyed answer is "All of the mentioned". Note that modern AI, like large language models, has improved a lot in these areas, but for the exam, keep the book answer.

   **Why the other options are wrong:**

   - (a), (b) and (c) each name only one of the weak areas. The key treats all three as weak, so choosing one alone is incomplete.

   **Remember for the exam:**

   - Areas where AI is strong and widely used: **game playing**, **planning and scheduling**, **diagnosis** (medical expert systems like MYCIN), **speech recognition**, **robotics**.
   - Areas called "not done yet" in old MCQs: robust natural language understanding, real-time planning in dynamic worlds, web mining.
   - **NLP** = Natural Language Processing; the hardest part is understanding meaning and context.

   </blockquote>
   </details>

48. **Which of the following is an expansion of Artificial Intelligence application?** *[nipu bhai mcq 702]*  
   (a) Game Playing  
   (b) Planning and Scheduling  
   (c) Diagnosis  
   (d) All of the entioned

   answer: d — All of the entioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Game playing, planning and scheduling, and diagnosis are all well-known application areas of AI.

   AI is used wherever a task needs decisions, search or expert knowledge.

   - **Game playing**: one of the first AI tasks. Arthur Samuel's checkers program (1950s) learned from experience. IBM's **Deep Blue** beat chess champion Garry Kasparov in 1997, and **AlphaGo** beat top Go players in 2016. Games use search methods like *minimax* and *alpha-beta pruning*.
   - **Planning and scheduling**: AI finds a sequence of actions to reach a goal. NASA used AI planning software to control spacecraft and the Mars rovers. Airlines and factories use AI scheduling.
   - **Diagnosis**: AI finds the cause of a problem from symptoms. **MYCIN** was an expert system that diagnosed blood infections. AI also diagnoses faults in machines.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each correct on their own, but the question asks which are AI applications, and all three are. So "All of the mentioned" is the full answer.

   **Remember for the exam:**

   | Application | Famous example |
   |---|---|
   | Game playing | Deep Blue (chess, 1997), AlphaGo (Go, 2016) |
   | Expert system / diagnosis | MYCIN (medicine), DENDRAL (chemistry) |
   | Planning and scheduling | NASA Remote Agent, Mars rovers |
   | NLP | Chatbots, machine translation |
   | Computer vision | Face recognition, self-driving cars |
   | Robotics | Industrial robots, robot vacuum cleaners |

   </blockquote>
   </details>

49. **What is the name of Artificial Intelligence which allows machines to handle vague information with a deftness that mimics human intuition?** *[nipu bhai mcq 702]*  
   (a) Human intelligence  
   (b) Boolean logic  
   (c) Functional logic  
   (d) Fuzzy logic

   answer: d — Fuzzy logic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Fuzzy logic.** Fuzzy logic lets a machine handle vague ideas like "warm" or "a little fast" by using degrees of truth, much like human intuition.

   In normal **Boolean logic**, a statement is either completely true (1) or completely false (0). But real life is often vague. Is 28°C "hot"? Partly. **Fuzzy logic**, introduced by **Lotfi Zadeh in 1965**, allows any truth value between 0 and 1. So 28°C might be "hot" to degree 0.6. A fuzzy system uses simple rules such as "IF temperature is high THEN fan speed is fast" and blends them smoothly. This is how people reason when they do not have exact numbers.

   Fuzzy logic became one of the first AI ideas to be widely sold in products. It is used in washing machines, air conditioners, rice cookers, camera autofocus, car braking systems and the Sendai subway in Japan.

   **Why the other options are wrong:**

   - (a) Human intelligence is what AI tries to copy; it is not a type of AI.
   - (b) Boolean logic only allows true or false, so it cannot handle vague information.
   - (c) Functional logic is not the AI technique for vague data.

   **Remember for the exam:**

   | Topic | Fact |
   |---|---|
   | Inventor | Lotfi A. Zadeh, 1965 |
   | Truth values | Any real number from 0 to 1 |
   | Based on | Fuzzy set theory; membership function |
   | Steps | Fuzzification → rule evaluation (inference) → defuzzification |
   | Uses | Washing machines, AC, cameras, ABS brakes, train control |

   </blockquote>
   </details>

50. **What is the total number of quantification available in artificial intelligence?** *[nipu bhai mcq 702]*  
   (a) 4  
   (b) 3  
   (c) 1  
   (d) 2

   answer: d — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) 2.** First-order logic, which AI uses to represent knowledge, has two quantifiers: the **universal quantifier (∀)** and the **existential quantifier (∃)**.

   A **quantifier** tells us *how many* objects a statement is about. In **first-order logic (FOL)**, also called predicate logic, we use variables like x, and quantifiers say for which values of x the statement holds.

   - **Universal quantifier ∀** ("for all"): the statement is true for every object. Example: ∀x King(x) → Person(x) means "every king is a person".
   - **Existential quantifier ∃** ("there exists"): the statement is true for at least one object. Example: ∃x Crown(x) ∧ OnHead(x, John) means "there is a crown on John's head".

   **Why the other options are wrong:**

   - (a) 4, (b) 3 and (c) 1 do not match; standard FOL defines exactly two quantifiers.

   **Remember for the exam:**

   | Quantifier | Symbol | Read as | Usual connective |
   |---|---|---|---|
   | Universal | ∀ | for all / for every | Implication (→) |
   | Existential | ∃ | there exists / for some / at least one | Conjunction (∧) |

   - **Negation rules:** ¬∀x P(x) ≡ ∃x ¬P(x) and ¬∃x P(x) ≡ ∀x ¬P(x).
   - Two quantifiers of the same type can swap places; ∀ and ∃ mixed together cannot.
   - Propositional logic has **no** quantifiers; that is the main thing FOL adds.

   </blockquote>
   </details>

51. **In case a machine is capable of changing its course of action based on the external environment without any external help then the machine is called ____.** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) Intelligent  
   (b) Mobile  
   (c) Both A and B  
   (d) None of the above

   answer: a — Intelligent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Intelligent.** A machine that changes its course of action by itself, based on what it senses around it, is called an intelligent machine.

   An **intelligent machine** can perceive its surroundings, think about what it sees and adapt its behaviour without a human telling it what to do. For example, a robot that meets an obstacle and picks a new path on its own is intelligent. Such a machine is a **rational agent**: it chooses the action that best helps it reach its goal in the current situation.

   **Why the other options are wrong:**

   - (b) *Mobile* only means the machine can move. A remote-controlled car is mobile but not intelligent, because a human makes every decision.
   - (c) "Both A and B" is wrong because being mobile is not needed. A chess program changes its moves based on the board, yet it cannot move.
   - (d) "None of the above" is wrong because (a) is correct.

   **Remember for the exam:**

   - **Autonomy** = acting on its own experience instead of only built-in instructions.
   - **Rational agent** = does the right thing to get the best expected result.
   - **Intelligent agent** properties: perceives the environment, acts autonomously, learns, works toward goals.
   - Example adaptive behaviour: a robot vacuum that turns when it bumps a wall; a self-driving car that brakes for a pedestrian.

   </blockquote>
   </details>

52. **____ is considered a type of artificial intelligence agent.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Simple Reflex AI Agent  
   (b) Learning AI Agent  
   (c) Goal-Based AI Agent  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Simple reflex, learning and goal-based agents are all standard types of AI agents.

   Russell and Norvig's AI textbook lists **five** basic types of agents, from simplest to most capable:

   - **Simple reflex agent**: acts only on the current percept, using *condition–action* (if–then) rules. It has no memory. Example: an automatic door.
   - **Model-based reflex agent**: keeps an internal *state* (a model of the world) so it can work when it cannot see everything. Example: a robot vacuum that remembers cleaned areas.
   - **Goal-based agent**: chooses actions that lead to a *goal*, using search and planning. Example: route planning to a destination.
   - **Utility-based agent**: when many actions reach the goal, it picks the *best* one using a utility (happiness score). Example: choosing the fastest and cheapest route.
   - **Learning agent**: improves itself from experience and feedback.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each correct but incomplete. All three are agent types, so "All of the above" is the answer.

   **Remember for the exam:**

   | Agent | Uses memory/state? | Key idea |
   |---|---|---|
   | Simple reflex | No | Condition–action rules on the current percept |
   | Model-based | Yes | Internal model of how the world works |
   | Goal-based | Yes | Plans to reach a goal |
   | Utility-based | Yes | Picks the action with the highest utility |
   | Learning | Yes | Learning element, critic, performance element, problem generator |

   </blockquote>
   </details>

53. **AI agent can interact with its environment by using ____.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) only perceivers  
   (b) only sensors  
   (c) sensors and perceivers  
   (d) None of the above

   answer: c — sensors and perceivers  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) sensors and perceivers.** An agent needs one part to take in information and another part to act; among these options, "sensors and perceivers" is the pair the answer key accepts.

   An AI agent interacts with its environment in a loop:

   - **Sensors** take information *in* from the environment. These inputs are called **percepts**. Examples: a camera, a microphone, a keyboard.
   - **Actuators** (also called **effectors**) send actions *out* to change the environment. Examples: motors, wheels, a speaker, a screen.

   The textbook term for the second part is **actuators**. The MCQ bank this question comes from uses the word "perceivers" for it. Since (c) is the only option that gives the agent both an input side and an output side, it is the keyed answer. If you ever see "sensors and actuators" as an option, choose that.

   ![Diagram of an intelligent agent: percepts flow from the environment into the agent through sensors, and actions flow back to the environment through effectors](images/ai-and-ml-intelligent-agent-structure.webp)
   *Figure: Intelligent agent structure — percepts in through sensors, actions out through effectors. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) Only perceivers: the agent would have no proper way to sense its world.
   - (b) Only sensors: the agent could sense but never act, so it could not affect the environment.
   - (d) None of the above: wrong, because (c) is the keyed answer.

   **Remember for the exam:**

   - An agent "perceives and acts upon the environment using **sensors and actuators**".
   - **PEAS** = Performance measure, Environment, Actuators, Sensors.
   - **Percept** = one input at a moment; **percept sequence** = the full history of inputs.
   - Human agent: eyes/ears are sensors; hands/legs are actuators.

   </blockquote>
   </details>

54. **There are ____ types of observing environments?** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 0

   answer: c — 2  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) 2.** By how much the agent can see, environments are of two types: **fully observable** and **partially observable**.

   The *observability* of an environment tells us how much of its state the agent's sensors can see at any moment.

   - **Fully observable**: the sensors show the complete state of the environment at every moment. The agent does not need memory to know what is going on. Example: chess, where the whole board is visible.
   - **Partially observable**: the sensors show only part of the state, maybe because of noisy or limited sensors. The agent must keep an internal memory to guess the rest. Example: poker (you cannot see other players' cards) or a self-driving car (it cannot see around a corner).

   Some books also mention an *unobservable* case where the agent has no sensors at all, but the standard two-way split is fully vs partially observable.

   **Why the other options are wrong:**

   - (a) 4, (b) 3 and (d) 0 do not match the standard classification of observability into two types.

   **Remember for the exam:** other environment properties also come in pairs.

   | Property | Pair | Example |
   |---|---|---|
   | Observability | Fully / Partially observable | Chess / Poker |
   | Determinism | Deterministic / Stochastic | Chess / Dice game, taxi driving |
   | Episodes | Episodic / Sequential | Image classification / Chess |
   | Change | Static / Dynamic | Crossword / Taxi driving |
   | States | Discrete / Continuous | Chess / Taxi driving |
   | Agents | Single-agent / Multi-agent | Crossword / Chess |

   </blockquote>
   </details>

55. **____ environment is considered strategic.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Partial  
   (b) Stochastic  
   (c) Deterministic  
   (d) Rational

   answer: c — Deterministic  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Deterministic.** A strategic environment is a deterministic environment in which the only uncertainty comes from what *other agents* do.

   An environment is **deterministic** if the next state is fully decided by the current state and the agent's action. There is no randomness. An environment is **stochastic** if chance also plays a part, so the same action can lead to different results.

   The AI textbook by Russell and Norvig adds a special case: if the environment is deterministic **except for the actions of other agents**, it is called **strategic**. Chess is the classic example. The rules of chess have no luck in them, so it is deterministic. But you cannot know which move your opponent will make, so you must think strategically. That is why a strategic environment is a kind of deterministic environment.

   **Why the other options are wrong:**

   - (a) *Partial* refers to observability (how much the agent can see), not to strategy.
   - (b) *Stochastic* means randomness in the environment itself, such as dice rolls. A strategic environment has no such randomness.
   - (d) *Rational* describes an agent that acts well, not a type of environment.

   **Remember for the exam:**

   | Term | Meaning | Example |
   |---|---|---|
   | Deterministic | Next state fully decided by current state + action | 8-puzzle, crossword |
   | Strategic | Deterministic except for other agents' actions | Chess |
   | Stochastic | Outcome has randomness | Backgammon, taxi driving |
   | Competitive multi-agent | Agents work against each other | Chess |
   | Cooperative multi-agent | Agents work together | Taxis avoiding collisions |

   </blockquote>
   </details>

56. **Which of the following is the function of an AI Agent?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) To map the percept sequence to an action  
   (b) To map the goal sequence to an action  
   (c) To work without direct interference from humans  
   (d) To map the environment sequence to an action

   answer: a — To map the percept sequence to an action  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) To map the percept sequence to an action.** The job of an AI agent is to look at everything it has perceived so far and choose an action; this mapping is called the **agent function**.

   A **percept** is what the agent senses at one moment. The **percept sequence** is the complete history of everything the agent has ever perceived. The **agent function** is a rule that takes this percept sequence and returns the action the agent should do. In short:

   `agent function: percept sequence → action`

   For example, a robot vacuum's percepts might be "location A, dirty". Its agent function says: if the current square is dirty, then suck; otherwise move to the other square. The **agent program** is the actual code that carries out this function on the machine.

   **Why the other options are wrong:**

   - (b) Agents do not map a "goal sequence" to actions. Goals guide some agents (goal-based agents), but the input to the agent function is the percept sequence.
   - (c) Working without human help is *autonomy*, a desirable property of agents, not the definition of their function.
   - (d) The agent does not get the "environment sequence" directly. It only knows the environment through its percepts.

   **Remember for the exam:**

   - **Agent function** (abstract maths idea) vs **agent program** (real code that implements it).
   - **Agent = Architecture + Program.**
   - An agent works in the cycle **perceive → think → act**.
   - A **rational agent** picks, for each percept sequence, the action expected to maximise its performance measure.

   </blockquote>
   </details>

57. **Which type of AI agent acts only on the current percept without considering the past?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Model-based agent  
   (b) Simple reflex agent  
   (c) Goal-based agent  
   (d) Learning agent

   answer: b — Simple reflex agent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Simple reflex agent.** A simple reflex agent looks only at what it senses right now and ignores all past percepts.

   A **simple reflex agent** works with **condition–action rules**, also called *if–then rules*. For example: "IF the car in front brakes, THEN brake." It checks the current percept, finds the matching rule and acts. It has no memory, so it cannot remember anything it saw earlier. This makes it fast and simple, but it only works well when the environment is **fully observable**. If it cannot see everything, it may get stuck in endless loops.

   ![Simple reflex agent: sensors read what the world is like now, condition-action rules choose what to do now, and actuators perform the action on the environment](images/ai-and-ml-simple-reflex-agent.webp)
   *Figure: A simple reflex agent goes straight from the current percept to an action through condition–action rules. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) A model-based agent keeps an internal state built from past percepts, so it does consider the past.
   - (c) A goal-based agent thinks about future results of its actions to reach a goal, using its stored model of the world.
   - (d) A learning agent uses past experience and feedback to improve, which is the opposite of ignoring the past.

   **Remember for the exam:**

   - Simple reflex agent examples: automatic door, thermostat that turns on heat below a set temperature, traffic light on a fixed timer.
   - Weakness: needs a fully observable environment; can loop forever when it cannot see everything.
   - Fix: add memory → **model-based reflex agent**.

   </blockquote>
   </details>

58. **A GPS navigation system is an example of which type of AI agent?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Utility-based agent  
   (b) Goal-based agent  
   (c) Simple reflex agent  
   (d) Learning agent

   answer: b — Goal-based agent  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Goal-based agent.** A GPS navigation system has a clear goal — the destination — and plans a sequence of turns to reach it, which is exactly how a goal-based agent works.

   A **goal-based agent** knows the current state, has a **goal** (a desired state), and uses **search and planning** to find actions that lead from the current state to the goal. It thinks about the future: "If I turn left here, will I get closer to the destination?" The GPS knows where you are, knows where you want to go, and searches the road map to build a route.

   The difference from a **utility-based** agent is small but important. A goal-based agent is happy with *any* route that reaches the destination. A utility-based agent compares routes and picks the *best* one, for example the fastest or cheapest. In the standard MCQ, GPS navigation is the textbook example of a goal-based agent.

   **Why the other options are wrong:**

   - (a) A utility-based agent would be the answer only if the question stressed choosing the *best* route by a score such as time or cost.
   - (c) A simple reflex agent reacts only to the current percept and cannot plan a whole route.
   - (d) A learning agent improves from experience. Route finding to a fixed destination does not need that.

   **Remember for the exam:**

   | Agent | Typical example |
   |---|---|
   | Simple reflex | Automatic door, thermostat |
   | Model-based reflex | Robot vacuum that maps rooms |
   | Goal-based | GPS navigation, route planner |
   | Utility-based | Route chooser that minimises time/cost, trading agent |
   | Learning | Spam filter, recommendation system that improves with feedback |

   </blockquote>
   </details>

59. **In AI, which of the following is an example of a model-based agent?** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Thermostat  
   (b) Robot vacuum cleaner  
   (c) Movie recommendation system  
   (d) Simple reflex wiper system

   answer: b — Robot vacuum cleaner  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Robot vacuum cleaner.** A robot vacuum keeps an internal map of the room and remembers which parts it has already cleaned, so it is a model-based agent.

   A **model-based reflex agent** keeps an **internal state**, which is its memory of the parts of the world it cannot see right now. It updates this state using two kinds of knowledge: *how the world changes by itself* and *what its own actions do*. Then it uses condition–action rules on this state. A robot vacuum cannot see the whole house at once, so it builds a map, tracks where it has been and where the obstacles are, and decides where to go next.

   ![Model-based reflex agent: the agent combines its stored state, knowledge of how the world evolves and what its actions do to work out what the world is like now, then applies condition-action rules](images/ai-and-ml-model-based-reflex-agent.webp)
   *Figure: A model-based reflex agent adds an internal state to the simple reflex design. Source: GeeksforGeeks.*

   **Why the other options are wrong:**

   - (a) A basic thermostat only checks the current temperature and switches heat on or off. It is a simple reflex agent.
   - (c) A movie recommendation system learns your taste from your past ratings and improves over time, so it is usually given as a learning agent.
   - (d) A simple reflex wiper system turns the wipers on when its sensor detects rain. It has no internal model, so it is a simple reflex agent.

   **Remember for the exam:**

   - Model-based agent = simple reflex agent + **internal state (memory)**.
   - It works in **partially observable** environments, where a simple reflex agent fails.
   - Its model answers two questions: *How does the world evolve?* and *What do my actions do?*
   - Other examples: a self-driving car tracking nearby cars it cannot currently see.

   </blockquote>
   </details>

60. **Which of the following is an example of artificial intelligent agent/agents?** *[nipu bhai mcq 702]*  
   (a) Autonomous Spacecraft  
   (b) Human  
   (c) Robot  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** An autonomous spacecraft, a human and a robot each sense their surroundings and act on them, so all three are agents.

   In AI, an **agent** is anything that perceives its environment through **sensors** and acts upon it through **actuators** (effectors). It can be a living being, a machine or a piece of software.

   - **Human agent**: senses with eyes, ears, skin, nose and tongue; acts with hands, legs and mouth.
   - **Robotic agent**: senses with cameras, sonar, infrared and bump sensors; acts with motors, wheels, grippers, lights and speakers.
   - **Autonomous spacecraft**: reads its own instruments and makes decisions on board, for example how to fire its thrusters, without waiting for commands from Earth. NASA's *Remote Agent* on Deep Space 1 (1999) is a famous example.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each valid agents, but picking only one ignores the other two. The complete answer is "All of the mentioned".

   **Remember for the exam:**

   - Agent definition: **perceives** through sensors, **acts** through actuators.
   - **Software agent** (softbot): senses keystrokes, file contents and network data; acts by showing output, writing files and sending data. A web crawler is an example.
   - **Intelligent agent** = an agent that acts autonomously and rationally to reach its goals.
   - **PEAS** for a robot vacuum: Performance = cleanliness; Environment = room; Actuators = wheels, brushes; Sensors = camera, dirt sensor, bump sensor.

   </blockquote>
   </details>

61. **On which approach the face recognition system is based?** *[nipu bhai mcq 690], [nipu bhai mcq 698]*  
   (a) Weak AI Approach  
   (b) Cognitive AI Approach  
   (c) Strong AI Approach  
   (d) Applied AI Approach

   answer: d — Applied AI Approach  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Applied AI Approach.** A face recognition system is a practical, commercial "smart" product, and building such products is the goal of *applied AI*.

   AI work is often grouped by its aim. **Applied AI** (also called advanced information processing) tries to build systems that are useful and can be sold, such as a face recognition lock for a building, a medical diagnosis tool or a stock-trading system. It does not try to copy the whole human mind. It only tries to do one real job well. A face recognition system matches a face from a camera against stored faces, which is exactly such a job.

   **Why the other options are wrong:**

   - (a) **Weak AI** is the idea that a machine only *acts* intelligent without having a real mind. It is a philosophical view about all AI, not the approach used to build a specific product.
   - (b) **Cognitive AI** (cognitive simulation) uses computers to test theories about how the human mind works, for example how we recognise faces. Its aim is to understand the mind, not to sell a system.
   - (c) **Strong AI** aims to build a machine whose overall intelligence equals a human's. No face recognition system does that.

   **Remember for the exam:**

   | Approach | Goal | Example |
   |---|---|---|
   | Strong AI | Human-level general intelligence | Still a research goal |
   | Weak AI | Machine only behaves intelligently | Chess program |
   | Applied AI | Commercial, practical "smart" systems | Face recognition, expert systems |
   | Cognitive simulation | Test theories of the human mind | Models of memory and face recognition |

   </blockquote>
   </details>

62. **____ is considered the expansion of Artificial intelligence applications.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Planning and Scheduling  
   (b) Diagnosis  
   (c) Game Playing  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Planning and scheduling, diagnosis and game playing are all well-known areas where AI applications have grown.

   AI started with small toy problems. Over time its use spread (expanded) into many real fields:

   - **Planning and scheduling**: an AI planner finds a sequence of actions that reaches a goal. It is used to schedule factory work, plan delivery routes and even control spacecraft (NASA's Remote Agent).
   - **Diagnosis**: an expert system looks at symptoms and finds the cause. MYCIN diagnosed blood infections; similar systems find faults in machines and networks.
   - **Game playing**: programs such as Deep Blue (chess, 1997) and AlphaGo (Go, 2016) beat world champions using search and learning.

   Since every listed field is an AI application area, "All of the above" is correct.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each only one part of the answer. Picking just one leaves out the other two correct fields.

   **Remember for the exam:**

   | AI application area | Famous example |
   |---|---|
   | Game playing | Deep Blue, AlphaGo |
   | Medical diagnosis (expert system) | MYCIN |
   | Chemical analysis (expert system) | DENDRAL |
   | Planning and scheduling | NASA Remote Agent, logistics planners |
   | Natural language processing | Machine translation, chatbots |
   | Vision and robotics | Self-driving cars, face recognition |

   </blockquote>
   </details>

63. **Which of the following are valid 3D image processing techniques?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Motion  
   (b) Texture  
   (c) Contour  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Motion, texture and contour are all cues a vision system uses to recover 3D shape from 2D images.

   A camera gives only a flat 2D picture. To learn the 3D shape and depth of objects, computer vision uses several cues. Together these methods are called **"shape from X"**:

   - **Motion**: when the camera or the object moves, near points shift more than far points between frames. This shift (motion parallax / optical flow) reveals depth.
   - **Texture**: a regular pattern, like floor tiles, looks smaller and more squashed as the surface tilts away. That distortion tells the surface's slope and distance.
   - **Contour**: the outline (edge) of an object hints at its 3D form. For example, a curved outline suggests a curved surface.

   Because each of the three is a valid technique, the answer is "All of the above".

   **Why the other options are wrong:**

   - (a), (b) and (c) each name only one valid technique, so picking one alone is incomplete.

   **Remember for the exam:**

   | Cue ("shape from ...") | Needs | Idea |
   |---|---|---|
   | Stereo (binocular) | Two cameras | Difference between left and right images gives depth |
   | Motion | Several frames | Near objects move more than far ones |
   | Texture | One image | Pattern gets smaller and denser with distance |
   | Shading | One image | Brightness changes show surface curve |
   | Contour | One image | Outline shape shows 3D form |

   </blockquote>
   </details>

64. **____ is not an application of AI.** *[nipu bhai mcq 697], [nipu bhai mcq 690]*  
   (a) Database Management System  
   (b) Digital Assistants  
   (c) Natural Language Processing  
   (d) Computer Vision

   answer: a — Database Management System  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Database Management System.** A DBMS stores and fetches data by fixed rules, so it is ordinary software, not an AI application.

   A **DBMS** (Database Management System), such as MySQL or Oracle, keeps data in tables and answers queries written in SQL. It follows exact instructions. It does not learn from data, understand language or make human-like decisions, so it is not AI.

   An **AI application**, in contrast, does a task that normally needs human intelligence, like understanding speech or recognising objects.

   **Why the other options are wrong:**

   - (b) **Digital assistants** (Siri, Alexa, Google Assistant) use speech recognition and NLP to understand spoken requests. They are AI.
   - (c) **Natural Language Processing** (NLP) lets computers understand and produce human language. It is a core branch of AI.
   - (d) **Computer vision** lets computers "see" and understand images and video, for example face detection. It is a core branch of AI.

   **Remember for the exam:**

   - Common AI applications: expert systems, NLP, speech recognition, computer vision, robotics, game playing, face recognition, chatbots, self-driving cars, recommendation systems.
   - Not AI by themselves: DBMS, word processors, spreadsheet formulas, compilers, plain calculators.
   - Tip: if a tool only follows fixed, exact rules and never learns or reasons, it is usually *not* AI.

   </blockquote>
   </details>

65. **The recognition system in AI is of how many types?** *[nipu bhai mcq 698], [nipu bhai mcq 691]*  
   (a) 3  
   (b) 1  
   (c) 5  
   (d) 4

   answer: a — 3  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) 3.** MCQ sources list three types of recognition systems in AI: content-based image retrieval, biometric identification and handwriting recognition.

   A **recognition system** takes an input (an image, a fingerprint, a written word) and decides what it is by matching it against known patterns. The three types are:

   - **Content-Based Image Retrieval (CBIR)**: finds images in a large collection by what is *inside* the image (colour, shape, texture) instead of by its file name or tags. Google's "search by image" is an example.
   - **Biometric identification**: recognises a person from body features such as face, fingerprint, iris or voice. Phone face unlock is an example.
   - **Handwriting recognition**: turns handwritten text into computer text. It is related to OCR (Optical Character Recognition), which reads printed text.

   This grouping comes from quiz books; textbooks may group recognition tasks differently, but for this MCQ the expected answer is 3.

   **Why the other options are wrong:**

   - (b) 1, (c) 5 and (d) 4 do not match the three types listed above.

   **Remember for the exam:**

   | Recognition type | Input | Example |
   |---|---|---|
   | Content-based image retrieval | Image content | Reverse image search |
   | Biometric identification | Face, fingerprint, iris, voice | Face unlock, attendance machine |
   | Handwriting recognition | Handwritten text | Reading postal codes, signature pads |

   - All three are part of **pattern recognition**, a field of AI and machine learning.

   </blockquote>
   </details>

66. **Which of the following is NOT a common AI application?** *[nipu bhai mcq 699], [nipu bhai mcq 693]*  
   (a) Natural Language Processing (NLP)  
   (b) Robotics  
   (c) Spreadsheet calculations  
   (d) Generative AI

   answer: c — Spreadsheet calculations  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Spreadsheet calculations.** A spreadsheet formula only does exact arithmetic that the user writes, so it needs no artificial intelligence.

   When you type `=SUM(A1:A10)` in Excel, the program adds the numbers exactly as told. It does not learn, reason or understand anything. That is normal computation, not AI.

   **Artificial Intelligence** means making machines do tasks that usually need human intelligence: understanding language, seeing, learning from examples, planning or creating new content.

   **Why the other options are wrong:**

   - (a) **NLP** (Natural Language Processing) lets machines understand and produce human language. Translation, chatbots and spam filters use it.
   - (b) **Robotics** uses AI so robots can sense their surroundings, plan movements and act on their own, for example warehouse robots and self-driving cars.
   - (d) **Generative AI** creates new text, images, music or code. ChatGPT and image generators are examples.

   **Remember for the exam:**

   | AI application | What it does |
   |---|---|
   | NLP | Understands and generates human language |
   | Computer vision | Understands images and video |
   | Robotics | Senses, plans and acts in the real world |
   | Expert systems | Gives expert-level advice using rules |
   | Generative AI | Creates new content (text, images, code) |
   | Speech recognition | Turns speech into text |

   - Not AI: spreadsheet formulas, DBMS, calculators, simple word processing.

   </blockquote>
   </details>

67. **Which AI concept is focused on analyzing and generating human language?** *[nipu bhai mcq 701]*  
   (a) Expert Systems  
   (b) Machine Learning  
   (c) Generative AI  
   (d) Natural Language Processing (NLP)

   answer: d — Natural Language Processing (NLP)  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Natural Language Processing (NLP).** NLP is the branch of AI whose whole job is to analyse (understand) and generate human language.

   **Natural language** means the languages people speak and write, such as English or Bangla. NLP gives computers the ability to read, understand, translate and produce this language. It has two main parts:

   - **NLU (Natural Language Understanding)**: working out the meaning of text, for example finding whether a review is positive or negative.
   - **NLG (Natural Language Generation)**: producing text, for example writing a summary or a chatbot reply.

   **Why the other options are wrong:**

   - (a) **Expert systems** copy the decision-making of a human expert using IF-THEN rules. They are about reasoning in one field, not about language.
   - (b) **Machine learning** is the general method of learning patterns from data. NLP often *uses* machine learning, but ML itself is not focused on language.
   - (c) **Generative AI** creates new content of any kind (images, music, code, text). It can generate language, but the field that is *focused* on analysing and generating human language is NLP.

   **Remember for the exam:**

   - Common NLP tasks: machine translation, text summarisation, sentiment analysis, speech recognition, named entity recognition, question answering, chatbots.
   - Steps of NLP: lexical analysis, syntactic analysis (parsing), semantic analysis, discourse integration, pragmatic analysis.
   - Examples: Google Translate, Siri, Alexa, ChatGPT, spam filters.

   </blockquote>
   </details>

68. **What is the function of the system Student?** *[nipu bhai mcq 702]*  
   (a) program that can read algebra word problems only  
   (b) system which can solve algebra word problems but not read  
   (c) system which can read and solve algebra word problems  
   (d) None of the mentioned

   answer: c — system which can read and solve algebra word problems  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) system which can read and solve algebra word problems.** STUDENT read algebra word problems written in English and then solved them.

   **STUDENT** was an early AI program written in **LISP** by **Daniel G. Bobrow** for his PhD thesis at MIT in **1964**. It took a high-school algebra story problem typed in a limited form of English, for example "The sum of two numbers is 96 and one number is 16 larger than the other ...". It then:

   - Step 1: broke the English sentences into simple "kernel" sentences,
   - Step 2: turned them into algebra equations,
   - Step 3: solved the equations and printed the answer.

   If information was missing, it asked the user. Because it understood English input, STUDENT is often cited as an early achievement in **Natural Language Processing**.

   **Why the other options are wrong:**

   - (a) It did not only read the problems; it also solved them.
   - (b) It did read the problems; reading English was its key feature.
   - (d) Option (c) describes it correctly, so "None" is wrong.

   **Remember for the exam:**

   | Early AI program | Creator, year | What it did |
   |---|---|---|
   | Logic Theorist | Newell & Simon, 1956 | Proved logic theorems |
   | STUDENT | Bobrow, 1964 | Read and solved algebra word problems |
   | ELIZA | Weizenbaum, 1966 | Chatbot acting as a therapist |
   | SHRDLU | Winograd, 1970 | Understood commands about a blocks world |
   | MYCIN | Shortliffe, 1970s | Expert system for blood infections |

   </blockquote>
   </details>

69. **Which of the following is not an application of artificial intelligence?** *[nipu bhai mcq 702]*  
   (a) Face recognition system  
   (b) Chatbots  
   (c) LIDAR  
   (d) DBMS

   answer: d — DBMS  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) DBMS.** A DBMS only stores and manages data by fixed rules, so it is not an application of AI.

   A **DBMS** (Database Management System) such as MySQL or Oracle saves data in tables and runs SQL queries on it. It follows exact instructions and does not learn or reason.

   **Why the other options are wrong:**

   - (a) **Face recognition systems** use AI (computer vision and deep learning) to detect a face and match it with stored faces. Used in phone unlock and security.
   - (b) **Chatbots** use NLP to understand a user's message and reply in natural language. Used in customer service.
   - (c) **LIDAR** (Light Detection and Ranging) is a laser sensor that measures distance and builds a 3D map of the surroundings. In self-driving cars and robots, AI processes LIDAR data to detect cars, people and obstacles, so it is counted as an AI application area.

   **Remember for the exam:**

   - AI application areas: security (face recognition), business (chatbots), automobiles (LIDAR, self-driving), healthcare (diagnosis), finance (fraud detection), education, agriculture.
   - Not AI by themselves: DBMS, spreadsheet calculations, compilers, simple calculators.
   - LIDAR measures distance with laser light; RADAR uses radio waves; SONAR uses sound waves.

   </blockquote>
   </details>

70. **What is Machine Translation?** *[nipu bhai mcq 703]*  
   (a) Converts one human language to another  
   (b) Converts human language to machine language  
   (c) Converts any human language to English  
   (d) Converts Machine language to human language

   answer: a — Converts one human language to another  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Converts one human language to another.** Machine Translation (MT) uses a computer to translate text or speech from one natural language to another, for example English to Bangla.

   **Machine translation** is one of the oldest tasks of NLP (Natural Language Processing). The best-known example is **Google Translate**. MT has gone through three main stages:

   - **Rule-based MT**: linguists write grammar rules and dictionaries for both languages.
   - **Statistical MT**: the system learns word and phrase translations from large amounts of already-translated text.
   - **Neural MT**: a deep neural network (today usually a **Transformer**) reads the whole sentence and produces the translation. Modern Google Translate uses this.

   **Why the other options are wrong:**

   - (b) Turning human language into machine language is not translation in this sense. Code in a programming language is turned into machine code by a **compiler** or **interpreter**.
   - (c) MT works between *any* pair of languages, not only into English.
   - (d) Turning machine code into readable form is the job of a **disassembler** or **decompiler**, not MT.

   **Remember for the exam:**

   | Tool | Converts |
   |---|---|
   | Machine translation | One human language to another |
   | Compiler | Whole high-level program to machine code |
   | Interpreter | High-level program to machine code, line by line |
   | Assembler | Assembly language to machine code |
   | Speech recognition | Spoken words to text |

   </blockquote>
   </details>

71. **Which of the following includes major tasks of NLP?** *[nipu bhai mcq 703]*  
   (a) Automatic Summarization  
   (b) Discourse Analysis  
   (c) Machine Translation  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Automatic summarization, discourse analysis and machine translation are all standard major tasks of NLP.

   **NLP** (Natural Language Processing) is the part of AI that deals with human language. Its main tasks include:

   - **Automatic summarization**: making a short, readable summary of a long text. It can *extract* key sentences or *generate* new sentences (abstractive summary).
   - **Discourse analysis**: studying how sentences connect in a longer text, for example finding what "he" or "it" refers to, or whether a sentence is a question or a statement.
   - **Machine translation**: translating text from one human language to another, like Google Translate.

   All three are on the standard list of NLP tasks, so the answer is "All of the mentioned".

   **Why the other options are wrong:**

   - (a), (b) and (c) are each correct but incomplete on their own.

   **Remember for the exam:**

   | NLP task | What it does |
   |---|---|
   | Tokenization | Splits text into words or sentences |
   | Part-of-speech tagging | Labels each word as noun, verb, etc. |
   | Named entity recognition | Finds names of people, places, dates |
   | Parsing | Finds the grammar structure of a sentence |
   | Sentiment analysis | Finds if text is positive or negative |
   | Speech recognition | Turns speech into text |
   | Question answering | Answers questions from text |

   </blockquote>
   </details>

72. **Transfer learning in deep learning:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) Trains a model from scratch  
   (b) Reuses knowledge from a pretrained model for a related task  
   (c) Always requires more data than training from scratch  
   (d) Is not applicable to NLP tasks

   answer: b — Reuses knowledge from a pretrained model for a related task  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Reuses knowledge from a pretrained model for a related task.** Transfer learning takes a model already trained on a big dataset and adapts it to a new, related task.

   Training a deep network from zero needs huge data and long computing time. In **transfer learning**, we start with a **pretrained model**, one already trained on a large dataset such as ImageNet (millions of images). Its early layers have already learned general features like edges and textures. Then:

   - Step 1: **Freeze** the early layers so their learned weights stay the same.
   - Step 2: Replace the last layer with a new one for our task (for example, 2 classes: healthy / diseased leaf).
   - Step 3: **Fine-tune**: train the new layer, and maybe a few top layers, on our small dataset with a small learning rate.

   **Why the other options are wrong:**

   - (a) Training from scratch is the opposite of transfer learning.
   - (c) Transfer learning usually needs *less* data, because the model already knows general features.
   - (d) It is widely used in NLP. BERT and GPT are pretrained on huge text and then fine-tuned for tasks like sentiment analysis.

   **Remember for the exam:**

   - Benefits: less labelled data, shorter training, lower computing cost, often better accuracy on small datasets.
   - Popular pretrained models: VGG, ResNet, MobileNet, Inception (images); BERT, GPT (text).
   - **Fine-tuning** = continuing to train a pretrained model on new data.
   - **Negative transfer** = when the old task is too different and transfer makes results worse.

   </blockquote>
   </details>

73. **SHAP values are based on:** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Probability theory  
   (b) Game theory  
   (c) Gradient descent  
   (d) PCA

   answer: b — Game theory  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Game theory.** SHAP values come from the *Shapley value*, an idea from cooperative game theory for sharing a reward fairly among players.

   **SHAP** stands for **SHapley Additive exPlanations**. It was introduced by Lundberg and Lee in 2017 to explain the predictions of machine learning models. It is part of **Explainable AI (XAI)**, which tries to show *why* a model made a decision.

   The idea comes from the economist **Lloyd Shapley**. In a cooperative game, a team of players wins a prize, and the Shapley value tells how much each player deserves based on their contribution. SHAP treats:

   - each **feature** (for example age, income) as a **player**,
   - the model's **prediction** as the **prize**.

   Each feature's SHAP value is its average extra contribution over all possible groups of features. The SHAP values add up to the prediction minus the average (baseline) prediction. This is the "additive" part.

   **Why the other options are wrong:**

   - (a) Probability theory is used across ML, but it is not the basis of SHAP's fair-sharing idea.
   - (c) Gradient descent is an optimisation method for training models, not for explaining them.
   - (d) PCA (Principal Component Analysis) reduces the number of features; it does not explain predictions.

   **Remember for the exam:**

   | XAI method | Basis | Scope |
   |---|---|---|
   | SHAP | Shapley values (game theory) | Local and global |
   | LIME | Simple surrogate model around one prediction | Local |
   | Feature importance | Drop in accuracy when a feature is shuffled | Global |

   </blockquote>
   </details>

74. **Which of the following deep learning algorithms is used for generating new data?** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) CNN  
   (b) RNN  
   (c) GAN  
   (d) LSTM

   answer: c — GAN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) GAN.** A Generative Adversarial Network is built to create new, realistic data such as images.

   A **GAN** was introduced by **Ian Goodfellow in 2014**. It has two neural networks that compete with each other:

   - The **generator** takes random noise and tries to produce fake data (for example, a face image) that looks real.
   - The **discriminator** is a classifier that looks at a sample and tries to tell whether it is real or fake.

   Both improve during training. In the end the generator makes data so realistic that the discriminator cannot easily tell it apart. That is why GANs are used for data generation.

   **Why the other options are wrong:**

   - (a) **CNN** (Convolutional Neural Network) mainly *classifies* or *detects* things in images; it does not generate new data by itself.
   - (b) **RNN** (Recurrent Neural Network) processes sequences such as text or time series, mainly for prediction.
   - (d) **LSTM** is a special RNN with gates that remembers long sequences. It is used for sequence prediction, not mainly for generating new data like images.

   **Remember for the exam:**

   | Model | Best for |
   |---|---|
   | CNN | Images (classification, detection) |
   | RNN / LSTM / GRU | Sequences (text, speech, time series) |
   | GAN | Generating new realistic data |
   | VAE | Generating data through an encoder-decoder |
   | Diffusion model | Generating images from noise (Stable Diffusion) |
   | Transformer | Language (BERT, GPT) |

   - GAN types: DCGAN, Conditional GAN, CycleGAN, StyleGAN, SRGAN (super resolution).

   </blockquote>
   </details>

75. **Which deep learning model is most suitable for sequential data like text or speech?** *[nipu bhai mcq 699], [nipu bhai mcq 694]*  
   (a) CNN  
   (b) RNN  
   (c) Decision Tree  
   (d) Random Forest

   answer: b — RNN  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) RNN.** A Recurrent Neural Network has a memory (hidden state) that carries information from earlier steps, so it suits sequential data like text and speech.

   In **sequential data**, order matters. In "I grew up in Bangladesh, so I speak ___", the missing word depends on earlier words. An **RNN** reads the input one step at a time. At each step it combines the current input with its **hidden state**, a summary of what it has seen so far, and passes the updated state to the next step. This loop gives it memory.

   Plain RNNs suffer from the **vanishing gradient problem**: during training the error signal fades over many steps, so they forget long-ago inputs. **LSTM** (Long Short-Term Memory) and **GRU** (Gated Recurrent Unit) add gates to fix this.

   **Why the other options are wrong:**

   - (a) **CNN** is best for grid-like data such as images; it has no built-in memory of earlier steps.
   - (c) **Decision tree** is a classic ML model for tabular data, not a deep learning model for sequences.
   - (d) **Random forest** is a group of decision trees; it also has no notion of order in data.

   **Remember for the exam:**

   | RNN type | Example |
   |---|---|
   | One-to-one | Simple classification |
   | One-to-many | Image captioning |
   | Many-to-one | Sentiment analysis |
   | Many-to-many | Machine translation |

   - LSTM gates: input, forget, output. GRU gates: update, reset.
   - RNNs are trained with **Backpropagation Through Time (BPTT)**.

   </blockquote>
   </details>

76. **Which of the following best describes a Convolutional Neural Network (CNN)?** *[nipu bhai mcq 700], [nipu bhai mcq 694]*  
   (a) Processes sequential data  
   (b) Automatically extracts hierarchical features from grid-like data  
   (c) Learns by trial and error using rewards  
   (d) Performs clustering

   answer: b — Automatically extracts hierarchical features from grid-like data  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Automatically extracts hierarchical features from grid-like data.** A CNN learns features by itself from data arranged in a grid, such as the pixels of an image.

   ![Diagram of a CNN: an input image passes through repeated convolution + ReLU and pooling layers that form feature maps, then is flattened and sent to a fully connected layer that outputs class scores](images/ai-and-ml-cnn-architecture.webp)
   *Figure: Working of a Convolutional Neural Network. Source: GeeksforGeeks.*

   A **Convolutional Neural Network (CNN)** works mainly on **grid-like data**, data laid out in rows and columns like an image. Its layers are:

   - **Convolution layer**: small filters slide over the image and detect local patterns.
   - **ReLU**: an activation function that adds non-linearity.
   - **Pooling layer**: shrinks the feature maps but keeps the important information.
   - **Fully connected layer**: uses the final features to make a prediction.

   The features are **hierarchical**: early layers find edges, middle layers find shapes like eyes or wheels, and deep layers find whole objects like faces or cars. No one hand-codes these features; the CNN learns them.

   **Why the other options are wrong:**

   - (a) Processing sequential data is the job of RNN, LSTM or Transformer models.
   - (c) Learning by trial and error using rewards is **reinforcement learning**.
   - (d) Clustering (grouping unlabelled data) is **unsupervised learning**, e.g. K-means.

   **Remember for the exam:**

   - Uses: image classification, object detection, face recognition, medical image analysis.
   - Famous CNNs: LeNet-5 (Yann LeCun), AlexNet (2012), VGG, ResNet, Inception.
   - Key ideas: **local connections** and **weight sharing**, so CNNs need far fewer weights than fully connected networks.

   </blockquote>
   </details>

77. **The activation function ReLU in CNN is used to:** *[nipu bhai mcq 700], [nipu bhai mcq 694]*  
   (a) Reduce input dimensions  
   (b) Introduce non-linearity  
   (c) Generate synthetic data  
   (d) Perform clustering

   answer: b — Introduce non-linearity  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Introduce non-linearity.** ReLU bends the straight-line output of a layer, so the CNN can learn complex, non-linear patterns.

   **ReLU** stands for **Rectified Linear Unit**. Its rule is very simple:

   $f(x) = \max(0, x)$

   If the input is positive, it passes unchanged. If it is negative, it becomes 0.

   Why is this needed? A convolution only multiplies and adds, which is a **linear** operation. Stacking many linear layers still gives just one linear function, which can only draw straight-line boundaries. Real images need curved, complex boundaries. Putting ReLU after each convolution makes the network **non-linear**, so deep layers can model complex patterns.

   ReLU is popular because it is fast to compute and reduces the **vanishing gradient problem** compared with sigmoid and tanh.

   **Why the other options are wrong:**

   - (a) Reducing input dimensions is the job of the **pooling layer** (e.g. max pooling).
   - (c) Generating synthetic data is done by generative models like **GANs**.
   - (d) Clustering is an unsupervised task done by algorithms like K-means, not by an activation function.

   **Remember for the exam:**

   | Activation | Formula / range | Note |
   |---|---|---|
   | ReLU | $\max(0, x)$, range $[0, \infty)$ | Most used in hidden layers; can cause "dying ReLU" |
   | Leaky ReLU | $x$ if $x>0$, else $0.01x$ | Fixes dying ReLU |
   | Sigmoid | $1/(1+e^{-x})$, range (0, 1) | Binary output; vanishing gradient |
   | Tanh | Range (-1, 1) | Zero-centred |
   | Softmax | Probabilities that sum to 1 | Multi-class output layer |

   </blockquote>
   </details>

78. **Which type of Generative AI model works by starting with random noise and gradually refining it into realistic images?** *[nipu bhai mcq 701]*  
   (a) Transformers  
   (b) GANs  
   (c) Diffusion Models  
   (d) Variational Autoencoders

   answer: c — Diffusion Models  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Diffusion Models.** A diffusion model starts from pure random noise and removes the noise step by step until a realistic image appears.

   A **diffusion model** has two processes:

   - **Forward process**: during training, small amounts of noise are added to a real image again and again, over many steps, until it becomes pure noise. This part is fixed and learns nothing.
   - **Reverse process**: a neural network (often a **U-Net**) learns to predict and remove the noise at each step.

   To generate a new image, the model starts with random noise and applies the learned denoising steps one by one. More steps usually give better quality but slower generation. Stable Diffusion, DALL·E 2, Imagen and Midjourney are built on this idea.

   **Why the other options are wrong:**

   - (a) **Transformers** use the attention mechanism and mainly generate text one token at a time (GPT). They do not refine noise.
   - (b) **GANs** also take noise as input, but the generator makes the image in **one pass**, trained by competing with a discriminator. There is no gradual refining.
   - (d) **VAEs** (Variational Autoencoders) encode data into a compressed "latent space" and decode a sample from it in one step.

   **Remember for the exam:**

   | Generative model | Key idea |
   |---|---|
   | GAN | Generator vs discriminator (Goodfellow, 2014) |
   | VAE | Encoder-decoder with a latent space |
   | Diffusion model | Add noise, then learn to remove it step by step |
   | Transformer | Attention; predicts the next token (GPT) |

   - Diffusion models often give higher quality than GANs and avoid **mode collapse**, but they are slower to sample.

   </blockquote>
   </details>

79. **What is perceptron?** *[nipu bhai mcq 703]*  
   (a) a single layer feed-forward neural network with pre-processing  
   (b) an auto-associative neural network  
   (c) a double layer auto-associative neural network  
   (d) a neural network that contains feedback

   answer: a — a single layer feed-forward neural network with pre-processing  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) a single layer feed-forward neural network with pre-processing.** The perceptron has one layer of trainable weights, signals flow only forward, and its input passes through a fixed pre-processing stage first.

   The **perceptron** was invented by **Frank Rosenblatt** in **1957–58**. In his design, the input (sensory units, like the cells of a camera) first goes through a layer of **association units** whose connections are fixed and random. These are not trained, so they act only as a **pre-processing** stage. Only the final layer of weights is learned. That is why it is called a **single-layer** network "with pre-processing".

   It is **feed-forward**: data moves from input to output in one direction, with no loops. A neuron computes a weighted sum of inputs plus a bias and passes it through a step function, giving output 0 or 1.

   **Why the other options are wrong:**

   - (b) An **auto-associative** network (like a Hopfield network) recalls a stored pattern from a noisy version of it. The perceptron is a classifier.
   - (c) It is single-layer, not double-layer, and not auto-associative.
   - (d) It has no **feedback**; networks with feedback loops are **recurrent** networks.

   **Remember for the exam:**

   - A single-layer perceptron can only learn **linearly separable** problems, such as AND and OR.
   - It **cannot** learn **XOR**. Minsky and Papert showed this in their 1969 book *Perceptrons*.
   - A **Multi-Layer Perceptron (MLP)** with hidden layers, trained by **backpropagation**, can solve XOR.
   - Perceptron learning rule: $w \leftarrow w + \eta (t - y) x$.

   </blockquote>
   </details>

80. **AI systems that use neuron structures to, recognize patterns in data, is** *[nipu bhai mcq 755]*  
   (a) neural network  
   (b) fuzzy logic  
   (c) intelligent agent  
   (d) genetic algorithms

   answer: a — neural network  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) neural network.** An artificial neural network copies the structure of brain neurons and is especially good at recognising patterns in data.

   An **artificial neural network (ANN)** is made of many simple units called **neurons**, arranged in layers: an input layer, one or more hidden layers and an output layer. Each connection has a **weight**. A neuron adds up its weighted inputs, applies an activation function and passes the result on. During training, the weights are adjusted (usually by backpropagation) until the network gives correct outputs. After training it can recognise patterns such as faces, handwriting or spoken words.

   **Why the other options are wrong:**

   - (b) **Fuzzy logic** handles partial truth (values between 0 and 1) and vague words like "hot". It does not use neuron structures.
   - (c) An **intelligent agent** is anything that senses its environment and acts to reach goals. It is a general idea, not a neuron-based technique.
   - (d) **Genetic algorithms** copy natural evolution (selection, crossover, mutation) to search for good solutions. They are not built from neurons.

   **Remember for the exam:**

   | AI technique | Inspired by | Good at |
   |---|---|---|
   | Neural network | Brain neurons | Pattern recognition |
   | Genetic algorithm | Natural evolution | Optimisation and search |
   | Fuzzy logic | Human vague reasoning | Control with imprecise data |
   | Expert system | Human expert knowledge | Rule-based advice |

   </blockquote>
   </details>

81. **Procedural Domain Knowledge in a rule-based system is classified in the form of ____.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Control Rules  
   (b) Production Rules  
   (c) Meta Rules  
   (d) None of the above

   answer: b — Production Rules  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Production Rules.** In a rule-based system, procedural (how-to) domain knowledge is stored as production rules of the form IF condition THEN action.

   There are two broad kinds of knowledge:

   - **Declarative knowledge** is "knowing *what*": facts, such as "Dhaka is the capital of Bangladesh".
   - **Procedural knowledge** is "knowing *how*": what to do in a situation.

   A **rule-based system** (production system) stores its domain's procedural knowledge as **production rules**:

   ```text
   IF   the patient has fever AND rash
   THEN suspect measles
   ```

   The system has three parts: the **rule base** (all production rules), the **working memory** (current facts) and the **inference engine**, which checks which rules match the facts and fires them.

   **Why the other options are wrong:**

   - (a) **Control rules** decide the order in which rules are tried. They manage the search; they do not hold the domain's own procedural knowledge.
   - (c) **Meta rules** are "rules about rules", for example which rule to fire first when many match (conflict resolution). They are knowledge about using knowledge, not domain knowledge.
   - (d) Option (b) is correct, so "None" is wrong.

   **Remember for the exam:**

   - Inference methods: **forward chaining** (data-driven, from facts to goal) and **backward chaining** (goal-driven, from goal back to facts).
   - MYCIN used backward chaining; many configuration systems (e.g. XCON / R1) used forward chaining.
   - Other knowledge representations: semantic networks, frames, predicate logic.

   </blockquote>
   </details>

82. **What does the Bayesian network provide?** *[nipu bhai mcq 702], [nipu bhai mcq 703]*  
   (a) Partial description of the domain  
   (b) Complete description of the problem  
   (c) Complete description of the domain  
   (d) None of the mentioned

   answer: c — Complete description of the domain  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Complete description of the domain.** A Bayesian network lets you calculate every entry of the full joint probability distribution, so it describes the whole domain.

   A **Bayesian network** (also called a belief network) is a **directed acyclic graph (DAG)**:

   - Each **node** is a random variable, for example *Burglary*, *Alarm*, *JohnCalls*.
   - Each **arrow** shows a direct influence, for example Burglary → Alarm.
   - Each node has a **conditional probability table (CPT)** giving its probability for every combination of its parents' values.

   From these small tables you can compute the probability of *any* combination of all variables (the **full joint distribution**):

   $P(x_1, \dots, x_n) = \prod_{i} P(x_i \mid \text{Parents}(X_i))$

   Since the full joint distribution answers every probability question about the variables, the network is a **complete description of the domain**.

   **Why the other options are wrong:**

   - (a) It is not partial; every joint probability can be worked out from it.
   - (b) It describes the whole domain (all the variables and how they relate), not just one problem.
   - (d) Option (c) is correct, so "None" is wrong.

   **Remember for the exam:**

   - Based on **Bayes' theorem**: $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$.
   - The graph must have **no cycles** (acyclic).
   - It saves space: the CPTs are much smaller than a full joint table with $2^n$ rows.
   - A **hybrid** Bayesian network has both discrete and continuous variables.

   </blockquote>
   </details>

83. **How the bayesian network can be used to answer any query?** *[nipu bhai mcq 703]*  
   (a) Full distribution  
   (b) Joint distribution  
   (c) Partial distribution  
   (d) All of the mentioned

   answer: b — Joint distribution  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Joint distribution.** A Bayesian network represents the full joint distribution, and any query can be answered by adding up the relevant joint entries.

   A **joint distribution** gives the probability of every possible combination of values of all variables. In a Bayesian network, each joint entry is the product of the local probabilities:

   $P(x_1, \dots, x_n) = \prod_{i} P(x_i \mid \text{Parents}(X_i))$

   To answer a query such as "What is the chance of a burglary, given that John called?", we:

   - Step 1: write the needed probability as a sum over joint entries, covering every value of the hidden variables (here *Alarm*, *Earthquake*, ...);
   - Step 2: compute each joint entry by multiplying the values from the CPTs;
   - Step 3: add them up and normalise.

   This method is called **inference by enumeration**.

   **Why the other options are wrong:**

   - (a) "Full distribution" is not the standard term; the network encodes the *joint* distribution.
   - (c) A partial distribution would not let you answer *any* query.
   - (d) Since only (b) is correct, "All of the mentioned" is wrong.

   **Remember for the exam:**

   | Inference method | Type |
   |---|---|
   | Enumeration | Exact (sums joint entries) |
   | Variable elimination | Exact, avoids repeated work |
   | Rejection sampling, likelihood weighting | Approximate |
   | Gibbs sampling (MCMC) | Approximate |

   - Exact inference in a general Bayesian network is **NP-hard**.

   </blockquote>
   </details>

84. **The room temperature is hot. Here the hot (use of linguistic variable is used) can be represented by _______** *[nipu bhai mcq 703]*  
   (a) Fuzzy Set  
   (b) Crisp Set  
   (c) Fuzzy & Crisp Set  
   (d) None of the mentioned

   answer: a — Fuzzy Set  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (a) Fuzzy Set.** A vague word like "hot" is a linguistic value, and it is represented by a fuzzy set, where each temperature belongs to "hot" to some degree between 0 and 1.

   A **linguistic variable** is a variable whose values are words instead of numbers. *Temperature* is a linguistic variable, and its values can be "cold", "warm" and "hot".

   In a **crisp set** (ordinary set), an element is either fully in (1) or fully out (0). If "hot" were crisp, 30°C might be hot but 29.9°C not hot at all, which is unrealistic.

   In a **fuzzy set**, each element has a **membership value** from 0 to 1. For example:

   | Temperature | Membership in "hot" |
   |---|---|
   | 20°C | 0.0 |
   | 28°C | 0.5 |
   | 35°C | 1.0 |

   This matches how people actually use the word "hot".

   **Why the other options are wrong:**

   - (b) A crisp set allows only 0 or 1, so it cannot express "somewhat hot".
   - (c) A crisp set cannot represent a linguistic value, so "both" is wrong.
   - (d) Option (a) is correct, so "None" is wrong.

   **Remember for the exam:**

   - Fuzzy logic was introduced by **Lotfi A. Zadeh** in **1965**.
   - A fuzzy system has four parts: **fuzzification**, **rule base**, **inference engine**, **defuzzification**.
   - Uses: washing machines, air conditioners, car anti-lock brakes, camera autofocus.

   </blockquote>
   </details>

85. **Fuzzy Set theory defines fuzzy operators. Choose the fuzzy operators from the following.** *[nipu bhai mcq 703]*  
   (a) AND  
   (b) OR  
   (c) NOT  
   (d) All of the mentioned

   answer: d — All of the mentioned  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the mentioned.** Fuzzy set theory defines fuzzy AND, OR and NOT, usually computed as minimum, maximum and complement.

   In fuzzy logic, truth is a number from 0 to 1 called the **membership value** $\mu$. The Boolean operators are extended to work on these values. The most common set is the **Zadeh operators**:

   | Operator | Set operation | Rule |
   |---|---|---|
   | AND | Intersection | $\mu_{A \cap B}(x) = \min(\mu_A(x), \mu_B(x))$ |
   | OR | Union | $\mu_{A \cup B}(x) = \max(\mu_A(x), \mu_B(x))$ |
   | NOT | Complement | $\mu_{\bar{A}}(x) = 1 - \mu_A(x)$ |

   Example: if "hot" = 0.7 and "humid" = 0.4, then
   - hot AND humid = min(0.7, 0.4) = 0.4
   - hot OR humid = max(0.7, 0.4) = 0.7
   - NOT hot = 1 − 0.7 = 0.3

   When the values are only 0 and 1, these rules give the same results as normal Boolean logic.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each valid fuzzy operators, but choosing one alone is incomplete.

   **Remember for the exam:**

   - Fuzzy logic: values in [0, 1]. Boolean (crisp) logic: only 0 or 1.
   - In fuzzy logic, the **law of excluded middle** does not always hold: $\mu_A \text{ OR } \mu_{\bar{A}}$ can be less than 1.
   - **Defuzzification** turns the fuzzy output into one crisp number; the **centroid** (centre of gravity) method is the most common.

   </blockquote>
   </details>

86. **Blind Search is used for which of the mentioned situations?** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) Advanced Game Theory  
   (b) Real-life Simulation  
   (c) Small Search Space  
   (d) None of the above

   answer: c — Small Search Space  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Small Search Space.** Blind search has no domain knowledge to guide it, so it is practical only when the search space is small.

   **Blind search** (also called **uninformed search**) explores states in a fixed order without knowing which path is closer to the goal. It only knows how to generate the next states and how to recognise the goal. Because it may have to check almost every state, its time and memory grow very fast with the size of the problem. So it works well only for **small search spaces**.

   **Why the other options are wrong:**

   - (a) **Advanced game theory** problems (like chess) have huge game trees; they need adversarial search with pruning and heuristics.
   - (b) **Real-life simulations** have very large state spaces where blind search would be far too slow; they need heuristics.
   - (d) Option (c) is correct, so "None" is wrong.

   **Remember for the exam:**

   | Uninformed (blind) search | Data structure | Complete? | Optimal? |
   |---|---|---|---|
   | Breadth-First Search (BFS) | Queue (FIFO) | Yes | Yes (equal step cost) |
   | Depth-First Search (DFS) | Stack (LIFO) | No (infinite paths) | No |
   | Uniform Cost Search | Priority queue by path cost | Yes | Yes |
   | Depth-Limited Search | Stack with depth limit | No | No |
   | Iterative Deepening DFS | Repeated DFS with growing limit | Yes | Yes (equal step cost) |
   | Bidirectional search | Two searches meet in the middle | Yes | Yes (with BFS) |

   </blockquote>
   </details>

87. **____ is the informed search method.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Memory Bound Heuristic Search  
   (b) A\* Search  
   (c) Best First Search  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Memory-bounded heuristic search, A* search and best-first search all use a heuristic, so all are informed search methods.

   An **informed search** (also called **heuristic search**) uses extra problem knowledge in the form of a **heuristic function** $h(n)$. The heuristic estimates the cost from node $n$ to the goal, so the search can try promising paths first.

   - **Best-first search** always expands the node that looks best by an evaluation function. **Greedy best-first** uses $f(n) = h(n)$ only.
   - **A\* search** uses $f(n) = g(n) + h(n)$, where $g(n)$ is the actual cost so far. With an **admissible** heuristic (one that never overestimates), A* finds the optimal path.
   - **Memory-bounded heuristic search**, such as **IDA\*** and **SMA\***, still uses $f(n)$ but limits how much memory is used, because plain A* can run out of memory.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each correct on their own, so picking only one is incomplete.

   **Remember for the exam:**

   | Search | Evaluation | Note |
   |---|---|---|
   | Greedy best-first | $f(n) = h(n)$ | Fast, not optimal |
   | A* | $f(n) = g(n) + h(n)$ | Optimal if $h$ is admissible |
   | IDA* | Depth-first with an $f$ limit | Low memory |
   | SMA* | A* within fixed memory | Drops worst nodes when memory is full |
   | Hill climbing | Local search on $h$ | Can get stuck at local maxima |

   </blockquote>
   </details>

88. **Which of the following are informed search methods?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Best First Search  
   (b) A\* Search  
   (c) Memory Bound Heuristic Search  
   (d) All of the above

   answer: d — All of the above  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) All of the above.** Best-first search, A* search and memory-bounded heuristic search all use a heuristic to guide the search, so all are informed search methods.

   **Informed search** uses a **heuristic function** $h(n)$, an estimate of how far node $n$ is from the goal. This domain knowledge lets the search skip unpromising paths, so it is usually much faster than blind (uninformed) search.

   - **Best-first search** expands the node with the best evaluation value. In greedy best-first, $f(n) = h(n)$.
   - **A\* search** uses $f(n) = g(n) + h(n)$: actual cost so far plus estimated cost to the goal. If $h$ is **admissible** (never overestimates), A* is optimal.
   - **Memory-bounded heuristic search** (IDA\*, SMA\*, RBFS) keeps the heuristic idea but uses limited memory.

   **Why the other options are wrong:**

   - (a), (b) and (c) are each informed methods, so choosing only one leaves out the others.

   **Remember for the exam:**

   | Informed (heuristic) | Uninformed (blind) |
   |---|---|
   | Uses domain knowledge $h(n)$ | No domain knowledge |
   | Greedy best-first, A*, IDA*, SMA*, hill climbing | BFS, DFS, uniform cost, depth-limited, IDDFS, bidirectional |
   | Usually faster | Practical only for small search spaces |

   - **Admissible** heuristic: $h(n) \le$ true cost. **Consistent** heuristic: $h(n) \le c(n, n') + h(n')$.
   - For the 8-puzzle, common heuristics are misplaced tiles and Manhattan distance.

   </blockquote>
   </details>

89. **In AI, which type of search algorithm is used when agents have opposing goals?** *[nipu bhai mcq 699], [nipu bhai mcq 693]*  
   (a) Heuristic search  
   (b) Adversarial search  
   (c) Random search  
   (d) Depth-first search

   answer: b — Adversarial search  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (b) Adversarial search.** Adversarial search is used when two or more agents have opposing goals, as in two-player games.

   In a game like chess, your move is not the end; your opponent will reply to make things worse for you. **Adversarial search** plans moves while expecting the opponent's best replies. It is mostly used in **two-player zero-sum games**, where one player's gain is exactly the other's loss.

   The main algorithm is **Minimax**:

   - **MAX** (our agent) picks the move with the highest value.
   - **MIN** (the opponent) picks the move with the lowest value.
   - Values from the leaves of the game tree are passed upward, and MAX chooses the move with the best guaranteed result.

   **Alpha-beta pruning** speeds up Minimax by skipping branches that cannot change the decision.

   **Why the other options are wrong:**

   - (a) **Heuristic search** (e.g. A*) finds a path to a goal for a single agent; there is no opponent.
   - (c) **Random search** picks states randomly with no plan and no thought about an opponent.
   - (d) **Depth-first search** is a blind search for a single agent; it does not model an opponent's moves.

   **Remember for the exam:**

   - Games used for adversarial search: chess, tic-tac-toe, checkers, Go.
   - Minimax time complexity: $O(b^m)$ ($b$ = branching factor, $m$ = maximum depth).
   - **Expectiminimax** is used when the game has chance, like dice (backgammon).
   - Deep Blue (chess) used Minimax with alpha-beta pruning.

   </blockquote>
   </details>

90. **Which search is equal to minimax search but eliminates the branches that can’t influence the final decision?** *[nipu bhai mcq 702]*  
   (a) Depth-first search  
   (b) Breadth-first search  
   (c) Alpha-beta pruning  
   (d) None of the mentioned

   answer: c — Alpha-beta pruning  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (c) Alpha-beta pruning.** Alpha-beta pruning gives exactly the same move as Minimax but skips (prunes) branches that cannot affect the final decision.

   ![A game tree with MAX root A, MIN nodes B and C, and leaves D to I; after B returns 3, node C finds leaf value 1, so its last leaf I is pruned and the optimal value is 3](images/ai-and-ml-alpha-beta-pruning-tree.jpg)
   *Figure: Alpha-beta pruning on a small game tree. Source: GeeksforGeeks.*

   Minimax looks at every node of the game tree, which is slow. Alpha-beta pruning keeps two values while searching:

   - **Alpha (α)**: the best (highest) value MAX can already guarantee. Starts at $-\infty$.
   - **Beta (β)**: the best (lowest) value MIN can already guarantee. Starts at $+\infty$.

   When **α ≥ β** at a node, the rest of its children are skipped, because a rational player would never let the game reach there.

   In the figure, MIN node B gets values 3, 5, 6 and returns 3, so A now has α = 3. At MIN node C, leaf H gives 1, so β = 1. Now α (3) ≥ β (1): C can only be 1 or less, and MAX already has 3. So leaf I is pruned. The answer, 3, is the same as plain Minimax.

   **Why the other options are wrong:**

   - (a) **DFS** and (b) **BFS** are blind single-agent searches; they do not prune game-tree branches.
   - (d) Option (c) is correct, so "None" is wrong.

   **Remember for the exam:**

   - Same result as Minimax; only fewer nodes are checked.
   - Worst case $O(b^m)$; best case (perfect move ordering) $O(b^{m/2})$, so it can search about twice as deep in the same time.
   - MAX nodes update α; MIN nodes update β.

   </blockquote>
   </details>

91. **Which value is assigned to alpha and beta in the alpha-beta pruning?** *[nipu bhai mcq 703]*  
   (a) Alpha = max  
   (b) Beta = min  
   (c) Beta = max  
   (d) Both Alpha = max & Beta = min

   answer: d — Both Alpha = max & Beta = min  

   <details>
   <summary><b>Explanation</b></summary>
   <blockquote>

   **Correct answer: (d) Both Alpha = max & Beta = min.** In alpha-beta pruning, *alpha* belongs to the MAX player and *beta* belongs to the MIN player.

   Alpha-beta pruning is a speed-up for the **minimax algorithm**. Minimax is a method for two-player games (like chess or tic-tac-toe) where one player, MAX, tries to get the highest score and the other, MIN, tries to get the lowest score. Alpha-beta pruning gives the same result as minimax but skips (prunes) branches of the game tree that cannot change the final decision. It uses two extra values:

   - **Alpha (α):** the best (highest) value that MAX can already guarantee on the current path. Only MAX nodes update it: `alpha = max(alpha, value)`.
   - **Beta (β):** the best (lowest) value that MIN can already guarantee on the current path. Only MIN nodes update it: `beta = min(beta, value)`.

   When `alpha >= beta`, the remaining children of that node are not searched, because the other player would never let the game reach them.

   Why the other options are wrong:

   - **(a) Alpha = max** — true, but it tells only half of the story; beta is also defined.
   - **(b) Beta = min** — also true, but incomplete for the same reason.
   - **(c) Beta = max** — wrong; beta is tied to MIN, not MAX.

   **Remember for the exam**

   | Point | Alpha (α) | Beta (β) |
   |---|---|---|
   | Belongs to | MAX player | MIN player |
   | Initial value | −∞ | +∞ |
   | Updated at | MAX nodes | MIN nodes |
   | Update rule | α = max(α, value) | β = min(β, value) |

   - Pruning (cut-off) condition: **α ≥ β**.
   - Alpha-beta gives the **same answer** as plain minimax; it only saves work.
   - Minimax time: $O(b^d)$. With best move ordering, alpha-beta needs only about $O(b^{d/2})$, so it can search roughly twice as deep in the same time ($b$ = branching factor, $d$ = depth).
   - Minimax uses **depth-first search** (DFS) of the game tree.
   - Move ordering matters: if the best moves are tried first, more branches are pruned.

   </blockquote>
   </details>
