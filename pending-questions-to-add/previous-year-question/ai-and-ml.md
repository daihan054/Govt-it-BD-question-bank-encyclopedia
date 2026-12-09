<!-- TOC START -->
**Table of Contents** — 7 subtopics · 18 questions

MCQ **previous-year questions** for **AI & Machine Learning**, transcribed from the Nipu bhai book - with answers and explanations. Each one names a real exam, so it is a previous-year question under RULE 1c and belongs in `all-previous-year-question/mcq/` once reviewed.

- [Neural Networks & Deep Learning (6)](#neural-networks--deep-learning-6)
- [Machine Learning Concepts (4)](#machine-learning-concepts-4)
- [NLP, Vision & Robotics (3)](#nlp-vision--robotics-3)
- [AI Fundamentals & Languages (2)](#ai-fundamentals--languages-2)
- [Search & Problem Solving (1)](#search--problem-solving-1)
- [Intelligent Agents & Environments (1)](#intelligent-agents--environments-1)
- [Expert Systems & Knowledge Representation (1)](#expert-systems--knowledge-representation-1)

<!-- TOC END -->

---

## Neural Networks & Deep Learning (6)







1. **What is the Purpose of a Neural Network in AI?** *[Senior Officer (IT) 2026 nipu bhai mcq 688], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) To store files permanently in a computer  
   (b) To enable machines to learn patterns and make decisions from data  
   (c) To increase the speed of computer hardware  
   (d) To create computer networks only

   answer: b — To enable machines to learn patterns and make decisions from data  
   explanation: A neural network is the part of an AI system that learns. It is built from layers of simple units whose connection weights are adjusted during training, so the network picks up patterns in the data and can then classify, predict or decide on new inputs. It has nothing to do with storing files, speeding up hardware, or wiring computers together — a “computer network” and a “neural network” are different things despite the similar name.

2. **AI systems that use neuron structures to, recognize patterns in data, is** *[nipu bhai mcq 755]*  
   (a) neural network  
   (b) fuzzy logic  
   (c) intelligent agent  
   (d) genetic algorithms

   answer: a — neural network  
   explanation: A neural network is the AI technique that mimics the structure of neurons: layers of simple units whose connection weights are trained, which makes it good at recognising patterns in data.

3. **AI systems that use approximate reasoning to process ambiguous data, is** *[nipu bhai mcq 755]*  
   (a) neural network  
   (b) fuzzy logic  
   (c) intelligent agent  
   (d) genetic algorithms

   answer: b — fuzzy logic  
   explanation: Fuzzy logic handles vague or ambiguous information by allowing degrees of truth between 0 and 1, instead of a plain yes or no, so it can reason approximately — as in “the water is fairly hot”.

4. **Which Algorithm used in Artificial neural network?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Dijkstra Algorithm  
   (b) Backpropagation Algorithm  
   (c) Kruskal Algorithm  
   (d) Prim's Algorithm

   answer: b — Backpropagation Algorithm  
   explanation: Backpropagation Algorithm: It calculates the error of the output and propagates it backward through the network to update the weights and improve accuracy. Dijkstra Algorithm: It finds the shortest path between nodes in a graph or map. Kruskal Algorithm: It finds a minimum spanning tree in a graph by sorting all edges. Prim's Algorithm: It finds a minimum spanning tree by growing a single tree one edge at a time.

5. **______ method is a first order optimization method** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) Newton  
   (b) Quasi-Newton  
   (c) Gradient descent  
   (d) Conjugate gradient

   answer: c — Gradient descent  
   explanation: In Optimization: First-order methods use only the first derivative (gradient). Second-order methods use second derivatives (Hessian). \*\*Method types:\*\* | Method | Type | |---|---| | Newton | Second order | | Quasi-Newton | Approximate second order | | Gradient Descent | First order | | Conjugate Gradient | Usually treated as higher/advanced method | Optimization methods are grouped into first-order or second-order based on the mathematical derivatives (calculus) they use: - Gradient Descent (First-Order): This method uses only the first derivative (gradient) of the function to find the lowest point (minimum value). Because it only looks at the first slope, it is a first-order optimization method. - Newton and Quasi-Newton (Second-Order): These methods use both the first derivative and the second derivative (Hessian Matrix) to find the quickest path. Therefore, they are second-order methods. - Conjugate Gradient: This is an advanced method that usually relies on second-order properties to find the best path.

6. **Which neural network architecture is the foundation of most modern LLMs?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Bayesian Network  
   (b) Convolutional Neural Network (CNN):  
   (c) Transformer  
   (d) Auto encoder

   answer: c — Transformer  
   explanation: A transformer is a neural network architecture that forms the foundation of Natural Language Processing(NLP) and Large Language Models (LLMs) Most modern AI models use the Transformer architecture, including: Open AI's ChatGPT, Google's BERT, Meta's LLaMA. These models rely on the Transformer architecture to efficiently process and understand large amounts of language data.

## Machine Learning Concepts (4)







1. **In machine learning, supervised learning means:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) Training with unlabeled data  
   (b) No training is required  
   (c) Training with labeled data  
   (d) Only reinforcement signals are used

   answer: c — Training with labeled data  
   explanation: Training with labeled data In supervised learning, the model is trained using labeled data, where both input and correct output are provided. Unlabeled data → Unsupervised learning No training → Incorrect Reinforcement signals → Reinforcement learning

2. **Which ML type uses labeled training data?** *[nipu bhai mcq 765]*  
   (a) Unsupervised learning  
   (b) Reinforcement learning  
   (c) Supervised learning  
   (d) Semi-random learning

   answer: c — Supervised learning  
   explanation: Supervised Learning-এ input-এর সাথে correct output/label দেওয়া থাকে। \*\*Example:\*\* Input: House features Label: House price Model শেখে: Input → Expected Output ## Combined Bank — Assistant Programmer- 25106 — Date: 31.10.2026 (Time: 1 Hour, Marks: 100)

3. **Supervised learning means training a model on:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Unlabelled data to find clusters  
   (b) Rewards only, with no examples  
   (c) Labelled input-output examples  
   (d) Data with no target at all

   answer: c — Labelled input-output examples  
   explanation: Supervised learning trains a model using labelled data, where both input and the correct output are provided. Example: Training an email classifier using emails labelled as "Spam" or "Not Spam".

4. **Which one is a supervised learning algorithm?** *[49th Special BCS (Computer Science) nipu bhai mcq 839]*  
   (a) K-means  
   (b) Decision tree  
   (c) Apriori  
   (d) DBSCAN

   answer: b — Decision tree  
   explanation: Supervised Learning is a method in Machine Learning where the model is trained using labelled data. Each training example contains input data and the correct output (label). In a Decision Tree model, the training dataset contains both input features and their corresponding correct outputs (labels). It builds a tree structure to make predictions (classification or regression). \*\*Options:\*\* \*\*K-means →\*\* Unsupervised (Clustering) \*\*Decision Tree →\*\* Supervised Learning \*\*Apriori Algorithm →\*\* Unsupervised (Association rule learning) \*\*DBSCAN →\*\* Unsupervised (Clustering)

## NLP, Vision & Robotics (3)





1. **In the Model Context Protocol, resources, and prompts to an AI the component that exposes tools, application is the:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) MCP server  
   (b) Vector database  
   (c) Tokenizer  
   (d) Reranker

   answer: a — MCP server  
   explanation: In the Model Context Protocol (MCP), the MCP Server exposes tools, resources, and prompts to an AI application (MCP Client).

2. **The main challenges of NLP is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) ambiguity of sentences  
   (b) parts of speech tagging  
   (c) syntactic analysis od bluoria.  
   (d) tokenization

   answer: a — ambiguity of sentences  
   explanation: The hardest problem in natural language processing is ambiguity: the same sentence or word can mean different things depending on context (lexical, syntactic and semantic ambiguity). Tokenization, POS tagging and parsing are processing steps, not the core difficulty.

3. **In NLP, which one is used to convert words into numerical vectors that capture semantic meaning?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) Tokenization  
   (b) Word embeddings  
   (c) Stemming  
   (d) POS tagging

   answer: b — Word embeddings  
   explanation: Word embeddings (Word2Vec, GloVe, fastText) map each word to a dense numerical vector in which words used in similar contexts land close together, so the vector carries semantic meaning. Tokenization and stemming only reshape the text.

## AI Fundamentals & Languages (2)







1. **What is AI Development?** *[Senior Officer (IT) 2026 nipu bhai mcq 688]*  
   (a) The process of creating systems that can perform tasks requiring human intelligence  
   (b) The process of repairing computer hardware  
   (c) The process of designing only computer networks  
   (d) The process of increasing internet speed

   answer: a — The process of creating systems that can perform tasks requiring human intelligence  
   explanation: AI development means building systems that carry out tasks which normally need human intelligence — understanding language, recognising images, reasoning, planning and learning from experience. The work involves collecting data, choosing and training a model, then testing and deploying it. Repairing hardware, designing networks or improving internet speed are ordinary IT jobs, not AI development.

2. **What is Al Development?** *[Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) The process of creating systems that can perform tasks requiring human intelligence  
   (b) The process of repairing computer hardware  
   (c) The process of designing only computer networks  
   (d) The process of increasing internet speed

   answer: a — The process of creating systems that can perform tasks requiring human intelligence  
   explanation: AI development is the end-to-end process of designing, building, training, and deploying artificial intelligence systems that can learn from data, reason, and make decisions.

## Search & Problem Solving (1)








1. **Hill climbing search is a?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Local Maxima  
   (b) Infinite loop  
   (c) Demand Priority  
   (d) No Solution

   answer: a — Local Maxima  
   explanation: Hill climbing keeps moving to a better neighbouring state and stops when no neighbour is better, so it can settle on a local maximum rather than the global one.

## Intelligent Agents & Environments (1)




1. **Which of the following is a type of artificial intelligence agent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795]*  
   (a) Learning AI Agent  
   (b) Simple Reflex AI Agent  
   (c) Goal-Based AI Agent  
   (d) All of the above

   answer: d — All of the above  
   explanation: All listed are valid AI agent types. AI agents are categorized based on how they perceive and act: ▪ \*\*Simple\*\* Reflex Agent acts based on current perception. ▪ Goal-Based Agent acts to achieve specific goals. ▪ Learning Agent improves performance through experience.

## Expert Systems & Knowledge Representation (1)




1. **What is the form of Fuzzy logic?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796]*  
   (a) Two-valued logic  
   (b) Crisp set logic  
   (c) Many-valued logic  
   (d) Binary set logic

   answer: c — Many-valued logic  
   explanation: Fuzzy logic is a form of many-valued logic where truth values can be any real number between 0 and 1 (inclusive), allowing it to handle partial truths and degrees of membership rather than strict true/false conditions.
