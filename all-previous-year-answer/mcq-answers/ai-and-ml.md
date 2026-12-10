<!-- TOC START -->
**Table of Contents** — 1 subtopics · 56 questions

- [Machine Learning & AI Concepts (56)](#machine-learning--ai-concepts-56)

<!-- TOC END -->

---

## Machine Learning & AI Concepts (56)

1. **Which metric is the harmonic mean of precision and recall?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) ROC  
   B) AUC  
   C) F1-score  
   D) MSE

   answer: C — F1-score  
   explanation: F1 = 2 × (precision × recall) / (precision + recall).

2. **Which model architecture is the foundation of modern large language models?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Decision Tree  
   B) CNN  
   C) Transformer  
   D) K-means

   answer: C — Transformer  
   explanation: Transformers use attention mechanisms to process relationships among tokens and are the basis of most modern LLMs.

3. **Which decoding parameter generally controls the randomness of LLM output?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Epoch  
   B) Batch size  
   C) Temperature  
   D) Learning rate

   answer: C — Temperature  
   explanation: Higher temperature generally makes output more varied; lower temperature makes it more predictable.

4. **What is a major security risk when using LLMs with external tools?** *[Assistant Maintenance Engineer 28-11-2026]*  
   A) Data normalization  
   B) Model quantization  
   C) Prompt injection  
   D) Tokenization

   answer: C — Prompt injection  
   explanation: Malicious instructions in user input or retrieved content may manipulate a model into unintended behavior or tool use.

5. **Supervised learning means training a model on:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) Unlabelled data to find clusters  
   (b) Rewards only, with no examples  
   (c) Labelled input-output examples  
   (d) Data with no target at all

   answer: c — Labelled input-output examples  
   explanation: Supervised learning trains a model using labelled data, where both input and the correct output are provided. Example: Training an email classifier using emails labelled as "Spam" or "Not Spam".

6. **In the Model Context Protocol, resources, and prompts to an AI the component that exposes tools, application is the:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) MCP server  
   (b) Vector database  
   (c) Tokenizer  
   (d) Reranker

   answer: a — MCP server  
   explanation: In the Model Context Protocol (MCP), the MCP Server exposes tools, resources, and prompts to an AI application (MCP Client).

7. **The cosine similarity between vectors (1, 2, 2) and (2, 1, 2) is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) 8/9  
   (b) 2/3  
   (c) 1/3  
   (d) 1

   answer: a — 8/9  
   explanation: Cosine similarity = (a·b)/(|a||b|). Here a·b = 1×2 + 2×1 + 2×2 = 8, and both vectors have length √(1+4+4) = 3, so the similarity is 8/(3×3) = 8/9.

8. **In an LLM, a token is:** *[Combined Bank Assistant Programmer 31.10.2026 nipu bhai mcq 775]*  
   (a) A password for API access  
   (b) A unit of text the model processes  
   (c) A neural network layer  
   (d) A GPU instruction

   answer: b — A unit of text the model processes  
   explanation: A token is a small unit of text processed by a Large Language Model (LLM).

9. **ChatGPT-এর তৈরീകারক প্রতিষ্ঠান কোনটি?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Google  
    খ) Microsoft  
    গ) Open AI  
    ঘ) Meta

    answer: গ — Open AI  
    explanation: ChatGPT তৈরি করেছে মার্কিন কৃত্রিম বুদ্ধিমত্তা গবেষণা প্রতিষ্ঠান OpenAI (নভেম্বর ২০২২-এ প্রথম প্রকাশিত হয়)।

10. **If a machine learning model shows 56% and 48% training and test accuracies respectively, it has:** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Low bias and low variance  
    খ) High bias and high variance  
    গ) Low bias and high variance  
    ঘ) High bias and low variance

    answer: ঘ — High bias and low variance  
    explanation: মডেলটির training accuracy (56%) ও test accuracy (48%) উভয়ই কম (underfitting), অর্থাৎ এটির **High bias** রয়েছে; কিন্তু training ও test accuracy-র পার্থক্য কম হওয়ায় **Low variance** রয়েছে।

11. **Which one is an example of ensemble machine learning model?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Ada Boost  
    খ) SVM  
    গ) Linear Regression  
    ঘ) Logistic Regression

    answer: ক — Ada Boost  
    explanation: `AdaBoost` (Adaptive Boosting) হলো একটি ensemble machine learning মডেল যা একাধিক দুর্বল learner-কে একত্রিত করে শক্তিশালী মডেল তৈরি করে।

12. **Which one is an example of deep-learning model?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) SVM  
    খ) Naive Bayes  
    গ) Linear Regression  
    ঘ) CNN

    answer: ঘ — CNN  
    explanation: `CNN` (Convolutional Neural Network) হলো একটি deep-learning মডেল, যা মূলত ইমেজ প্রসেসিং ও কম্পিউটার ভিশনে ব্যবহৃত হয়।

13. **Which one is a hyperparameter of linear regression?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Learning rate  
    খ) Alpha(\alpha)  
    গ) Number of neighbors  
    ঘ) L1/L2 regularization

    answer: ক — Learning rate  
    explanation: Gradient Descent-এর মাধ্যমে Linear Regression মডেল প্রশিক্ষণের ক্ষেত্রে `Learning rate` একটি গুরুত্বপূর্ণ hyperparameter যা প্রতিটি ধাপে weight আপডেটের পরিমাণ নির্ধারণ করে।

14. **Which one is an unsupervised learning model?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) SVM  
    খ) KNN  
    গ) Linear Regression  
    ঘ) K-means clustering

    answer: ঘ — K-means clustering  
    explanation: `K-means clustering` হলো একটি unsupervised learning মডেল যা লেবেলবিহীন ডেটাকে সাদৃশ্যের ভিত্তিতে ক্লাস্টারে ভাগ করে। SVM, KNN ও Linear Regression হলো supervised learning মডেল।

15. **Which one is a dummy classifier?** *[BPSC Assistant Programmer/Assistant Maintenance Engineer 29-10-2026]*  
    ক) Linear Regression  
    খ) KNN  
    গ) SVM  
    ঘ) Zero-R

    answer: ঘ — Zero-R  
    explanation: `Zero-R` (Zero Rule) হলো একটি সহজতম baseline বা dummy classifier যা ইনপুট ফিচার উপেক্ষা করে কেবল সবচেয়ে ঘন ঘন আসা (majority) শ্রেণিটি predict করে।

16. **Which of the following is a type of artificial intelligence agent?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 795], [nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Learning AI Agent  
   (b) Simple Reflex AI Agent  
   (c) Goal-Based AI Agent  
   (d) All of the above

   answer: d — All of the above  
   explanation: All listed are valid AI agent types. AI agents are categorized based on how they perceive and act: ▪ \*\*Simple\*\* Reflex Agent acts based on current perception. ▪ Goal-Based Agent acts to achieve specific goals. ▪ Learning Agent improves performance through experience.

17. **What is the form of Fuzzy logic?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 796], [nipu bhai mcq 703]*  
   (a) Two-valued logic  
   (b) Crisp set logic  
   (c) Many-valued logic  
   (d) Binary set logic

   answer: c — Many-valued logic  
   explanation: Fuzzy logic is a form of many-valued logic where truth values can be any real number between 0 and 1 (inclusive), allowing it to handle partial truths and degrees of membership rather than strict true/false conditions.

18. **Which algorithm is commonly used for classification?** *[Combined Bank Senior Officer (ANE/ANSE) 16.10.2026 nipu bhai mcq 786]*  
   (a) K-means  
   (b) Decision tree  
   (c) PCA  
   (d) Apriori

   answer: b — Decision tree  
   explanation: Decision tree → A supervised learning algorithm widely used for both classification and regression tasks. It splits data into tree-like branches based on feature conditions to assign predefined class labels. K-means→ An unsupervised learning algorithm used for clustering data into groups based on similarity, not for classifying data into predefined labels. PCA (Principal Component Analysis) → An unsupervised technique used for dimensionality reduction and feature extraction. Apriori → An unsupervised learning algorithm used for association rule mining to find frequent itemsets in transactional datasets.

19. **Which authorization framework is most commonly used in the hidden layers of decentralized networks?** *[Combined Bank Officer (IT) 27.07.2026 nipu bhai mcq 803]*  
   (a) Sigmoid  
   (b) Tech  
   (c) ReLU  
   (d) Softmax

   answer: c — ReLU  
   explanation: a Sigmoid – Activation function; সাধারণত binary output/probability-এর ক্ষেত্রে ব্যবহৃত হয়। (b) Tech – প্রচলিত কোনো standard activation function নয়। (c) Relu – Rectified Linear Unit; Neural Network-এর hidden layers-এ বহুল ব্যবহৃত activation function। (d) Softmax – সাধারণত multi-class classification-এর output layer-এ ব্যবহৃত হয়।

20. **Which Algorithm used in Artificial neural network?** *[Combined Bank Senior Officer (IT) 25.07.2026 nipu bhai mcq 816]*  
   (a) Dijkstra Algorithm  
   (b) Backpropagation Algorithm  
   (c) Kruskal Algorithm  
   (d) Prim's Algorithm

   answer: b — Backpropagation Algorithm  
   explanation: Backpropagation Algorithm: It calculates the error of the output and propagates it backward through the network to update the weights and improve accuracy. Dijkstra Algorithm: It finds the shortest path between nodes in a graph or map. Kruskal Algorithm: It finds a minimum spanning tree in a graph by sorting all edges. Prim's Algorithm: It finds a minimum spanning tree by growing a single tree one edge at a time.

21. **What is the Purpose of a Neural Network in AI?** *[Senior Officer (IT) 2026 nipu bhai mcq 688], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) To store files permanently in a computer  
   (b) To enable machines to learn patterns and make decisions from data  
   (c) To increase the speed of computer hardware  
   (d) To create computer networks only

   answer: b — To enable machines to learn patterns and make decisions from data  
   explanation: A neural network is the part of an AI system that learns. It is built from layers of simple units whose connection weights are adjusted during training, so the network picks up patterns in the data and can then classify, predict or decide on new inputs. It has nothing to do with storing files, speeding up hardware, or wiring computers together — a “computer network” and a “neural network” are different things despite the similar name.

22. **What is AI Development?** *[Senior Officer (IT) 2026 nipu bhai mcq 688], [Combined Bank Senior Officer (IT) 22.05.2026 nipu bhai mcq 823]*  
   (a) The process of creating systems that can perform tasks requiring human intelligence  
   (b) The process of repairing computer hardware  
   (c) The process of designing only computer networks  
   (d) The process of increasing internet speed

   answer: a — The process of creating systems that can perform tasks requiring human intelligence  
   explanation: AI development means building systems that carry out tasks which normally need human intelligence — understanding language, recognising images, reasoning, planning and learning from experience. The work involves collecting data, choosing and training a model, then testing and deploying it. Repairing hardware, designing networks or improving internet speed are ordinary IT jobs, not AI development.

23. **Which neural network architecture is the foundation of most modern LLMs?** *[Officer (IT) 2026 Preliminary Exam nipu bhai mcq 866]*  
   (a) Bayesian Network  
   (b) Convolutional Neural Network (CNN):  
   (c) Transformer  
   (d) Auto encoder

   answer: c — Transformer  
   explanation: A transformer is a neural network architecture that forms the foundation of Natural Language Processing(NLP) and Large Language Models (LLMs) Most modern AI models use the Transformer architecture, including: Open AI's ChatGPT, Google's BERT, Meta's LLaMA. These models rely on the Transformer architecture to efficiently process and understand large amounts of language data.

24. **In machine learning, which of the following best describes supervised learning?** *[Combined Bank Senior Officer (IT) 23.10.2025 nipu bhai mcq 875]*  
   (a) Finds patterns in unlabeled data  
   (b) Evaluates possible actions to find the best one  
   (c) Learns from labeled data to predict answers for new inputs  
   (d) Analyzes user behavior to predict future actions

   answer: c — Learns from labeled data to predict answers for new inputs  
   explanation: **Supervised learning** trains a model on labeled data (input + correct output). The model learns the relationship and then predicts outputs for new inputs.

   **Examples:** email → spam / not spam; image → cat / dog.

   Finding patterns in unlabeled data (a) is *unsupervised* learning; evaluating actions to find the best one (b) is closer to *reinforcement* learning.

25. **The main challenges of NLP is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) ambiguity of sentences  
   (b) parts of speech tagging  
   (c) syntactic analysis od bluoria.  
   (d) tokenization

   answer: a — ambiguity of sentences  
   explanation: The hardest problem in natural language processing is ambiguity: the same sentence or word can mean different things depending on context (lexical, syntactic and semantic ambiguity). Tokenization, POS tagging and parsing are processing steps, not the core difficulty.

26. **In NLP, which one is used to convert words into numerical vectors that capture semantic meaning?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 854]*  
   (a) Tokenization  
   (b) Word embeddings  
   (c) Stemming  
   (d) POS tagging

   answer: b — Word embeddings  
   explanation: Word embeddings (Word2Vec, GloVe, fastText) map each word to a dense numerical vector in which words used in similar contexts land close together, so the vector carries semantic meaning. Tokenization and stemming only reshape the text.

27. **The main drawback of hill climbing search is:** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 849]*  
   (a) high memory requirement  
   (b) Can get stuck in local optima  
   (c) expands all nodes  
   (d) Requires heuristic functions

   answer: b — Can get stuck in local optima  
   explanation: Hill Climbing is a local search algorithm. It continuously moves toward a better neighboring state. \*\*Its main problem is that it can get stuck at:\*\* ▪ Local maximum → better than all neighbors, but not the global best. ▪ Local minimum → in minimization problems. ▪ Plateau → neighboring states have the same value. ▪ Ridge → the best direction may not be directly reachable through neighboring moves.

28. **____ algorithm requires policy.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 852]*  
   (a) Supervised learning  
   (b) Fuzzy logic  
   (c) Deep learning  
   (d) Reinforcement learning

   answer: d — Reinforcement learning  
   explanation: \*\*Reinforcement Learning (RL)\*\* is a type of machine learning where an \*\*agent follows a policy\*\* to decide which action to take in a given state. Reinforcement Learning ↓ Agent → Policy → Action ↓ Reward/Penalty

29. **____ algorithm is best for time-series date.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 853]*  
   (a) CNN  
   (b) RNN  
   (c) DNN  
   (d) ANN

   answer: b — RNN  
   explanation: A recurrent neural network keeps a hidden state that carries information from one time step to the next, so it fits time-series and other sequential data. CNNs are built for grid data such as images.

30. **Which one below is not an Al technique?** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 859]*  
   (a) Gradient descent  
   (b) Genetic algorithm  
   (c) Deep learning  
   (d) Reinforcement learning

   answer: a — Gradient descent  
   explanation: The book keys gradient descent, treating it as a general optimization method from calculus rather than an AI technique in itself, while genetic algorithms, deep learning and reinforcement learning are AI techniques. (Gradient descent is of course the algorithm that trains most AI models, so this is the key's reasoning rather than a sharp line.)

31. **____ is not used as a performance metric for a regression model.** *[49th Special BCS (Information and Communication Technology) 10.10.2025 nipu bhai mcq 855]*  
   (a) R2  
   (b) RMSE  
   (c) Recall  
   (d) MAE

   answer: c — Recall  
   explanation: Recall is a classification metric, computed from true and false positives, so it has no meaning for a regression model. R², RMSE and MAE are the usual regression metrics.

32. **Which AI application involves teaching a computer to perform a task by example,rather than through explicit programming?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 896]*  
   (a) Unsupervised learning  
   (b) Reinforced learning  
   (c) Supervised learning  
   (d)Machine vision

   answer: c — Supervised learning  
   explanation: Supervised learning (তত্ত্বাবধায়ক শিখন) হলো মেশিন লার্নিং এর এমন একটি পদ্ধতি যেখানে মডেলকে ইনপুট এবং আউটপুট (লেবেল করা ডেটা বা example) একসাথে দিয়ে ট্রেইন করানো হয় — অর্থাৎ এটি "উদাহরণের মাধ্যমে শেখে" এবং এটিই explicit programming ছাড়া কাজ করার মূল বৈশিষ্ট্য। উদাহরণস্বরূপ, বিড়াল ও কুকুরের হাজার হাজার লেবেলযুক্ত ছবি দেখিয়ে মডেলকে শেখানো হয় কোনটি বিড়াল, কোনটি কুকুর — পরে নতুন ছবি দিলে মডেল নিজে চিনতে পারে। অন্যদিকে Unsupervised learning এ কোনো লেবেল থাকে না (মডেল নিজে প্যাটার্ন খোঁজে), Reinforcement learning এ ট্রায়াল-এরর ও রিওয়ার্ড-পেনাল্টির মাধ্যমে শেখা হয়, এবং Machine vision হলো AI এর একটি application যা ছবি বা ভিডিও বিশ্লেষণ করে — কিন্তু এটি নিজে কোনো লার্নিং পদ্ধতি নয়।

33. **What is the main goal of reinforcement learning?** *[Combined Bank Officer (IT) 04.10.2024 compact it 13 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 897]*  
   (a) To classify data into categories  
   (b) To optimize a system for maximum efficiency  
   (c) To make prediction based on historical data  
   (d) To learn optimal actions through trial and error

   answer: d — To learn optimal actions through trial and error  
   explanation: Reinforcement Learning (RL) এর মূল লক্ষ্য হলো 'trial and error' (চেষ্টা এবং ভুল) এর মাধ্যমে সবচেয়ে ভালো সিদ্ধান্ত (optimal action) নিতে শেখা। এই পদ্ধতিতে একটি 'Agent' পরিবেশের (Environment) সাথে ইন্টার‍্যাক্ট করে — সঠিক কাজের জন্য সে Reward পায় এবং ভুলের জন্য Penalty পায়; এভাবে সময়ের সাথে সে সর্বোচ্চ সঞ্চিত পুরস্কার পাওয়ার পথ (policy) শিখে নেয়। Data classification করা Supervised learning এর কাজ, historical data দিয়ে prediction করা Supervised/Regression এর কাজ, এবং maximum efficiency অপ্টিমাইজেশন RL এর একটি ফলাফল হতে পারে তবে এটি মূল সংজ্ঞা নয় — RL এর সংজ্ঞায়ন সবসময় trial-and-error interaction দিয়ে করা হয় (যেমন — AlphaGo গেম খেলে শেখা, রোবোটিক হাঁটা শেখা)।

34. **What does cross-validation mean in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 897]*  
   (a) The process of validating the results of a neural network  
   (b) The process of training a model on multiple datasets  
   (c) The process of splitting data into training and testing sets  
   (d) The technique for evaluating model performance using multiple subsets of data

   answer: d — The technique for evaluating model performance using multiple subsets of data  
   explanation: Cross-validation হলো একটি মেশিন লার্নিং মডেল কতটা ভালোভাবে কাজ করবে তা নির্ভরযোগ্যভাবে মূল্যায়ন করার একটি কৌশল। এখানে মূল ডেটাসেটকে k-টি সমান ভাগে (folds) ভাগ করা হয়; প্রতিটি পুনরাবৃত্তিতে (k-1)টি fold দিয়ে training এবং বাকি ১টি fold দিয়ে testing করা হয়, এই প্রক্রিয়া k বার চলে। সবশেষে সব পুনরাবৃত্তির ফলাফল গড় করলে মডেলের একটি নির্ভরযোগ্য performance estimate পাওয়া যায় যা overfitting ধরতে সাহায্য করে। সাধারণ train-test split (option c) এক বারই করা হয় তাই কম নির্ভরযোগ্য; cross-validation multiple subsets ব্যবহার করে বলেই এটি সবচেয়ে কার্যকর।

35. **What is the process of reducing the dimensionality of data while maintaining itsessential characteristics-** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 897]*  
   (a) Gradient Boosting oldeara  
   (b) k-means clustering  
   (c) Principal component Analysis  
   (d) Regression

   answer: c — Principal component Analysis  
   explanation: Principal Component Analysis (PCA) হলো একটি Dimensionality Reduction টেকনিক যা ডেটার মূল variance (তথ্যের সারাংশ) অক্ষুণ্ণ রেখে কম গুরুত্বপূর্ণ ফিচারগুলো বাদ দিয়ে ডেটার মাত্রা (dimension) কমিয়ে আনে। যেমন, ১০০টি ফিচার থাকলে PCA সেগুলোকে ২০টি Principal Component-এ সংকুচিত করতে পারে যা মূল তথ্যের ৯৫%+ ধারণ করে। এটি মূলত Unsupervised learning এর অংশ এবং visualization, noise reduction ও model speed বাড়াতে ব্যবহৃত হয়। K-means clustering ডেটাকে গ্রুপে ভাগ করে (dimensionality কমায় না), Gradient Boosting একটি ensemble learning method, এবং Regression একটি prediction technique — কোনোটিই dimensionality reduction নয়।

36. **What does the term 'hyperparameter' refer in AI?** *[Combined Bank Officer (IT) 04.10.2024 compact it 14 (ET: BIBM)], [Combined Bank Officer (IT) 04.10.2024 nipu bhai mcq 898]*  
   (a) Parameter learned by the model during training  
   (b) Parameter that define the structure of the model  
   (c) Parameter used to make prediction  
   (d) Parameter related to the loss function

   answer: b — Parameter that define the structure of the model  
   explanation: মেশিন লার্নিং এ Hyperparameter হলো এমন প্যারামিটার যার মান মডেল ট্রেইন করার আগেই মানুষ (developer) নির্ধারণ করে দেয় — এগুলো মডেলের গঠন (structure) ও শেখার প্রক্রিয়া নিয়ন্ত্রণ করে। উদাহরণ: neural network-এর layer সংখ্যা, প্রতিটি layer-এ neuron সংখ্যা, learning rate, k-NN এ k-এর মান, decision tree-তে max depth। অন্যদিকে সাধারণ Parameter (যেমন — weights, biases) মডেল নিজে ট্রেইনিং প্রক্রিয়ায় ডেটা থেকে শেখে। Hyperparameter tuning (সঠিক মান খোঁজা) মডেলের পারফরম্যান্সে বড় ভূমিকা রাখে এবং Grid Search, Random Search বা Bayesian Optimization দিয়ে করা হয়।

37. **GPT stands for-** *[Combined Bank Assistant Programmer 09.02.2024 compact it 18 (ET: BIBM)]*  
   (a) General Pre-trained Transformer.  
   (b) Generative Program Technology.  
   (c) Generative Process Technology.  
   (d) Generative Pre-trained Transformer.

   answer: d — Generative Pre-trained Transformer  
   explanation: GPT-এর পূর্ণরূপ Generative Pre-trained Transformer — এটি OpenAI তৈরি একটি Large Language Model (LLM) যা তিনটি মূল বৈশিষ্ট্যের সমন্বয়: Generative মানে এটি নতুন টেক্সট, কোড, অনুবাদ ইত্যাদি তৈরি করতে পারে; Pre-trained মানে বিশাল পরিমাণ ইন্টারনেট টেক্সট দিয়ে আগেই শেখানো হয়েছে; Transformer মানে এটি Attention mechanism ভিত্তিক একটি ডিপ লার্নিং আর্কিটেকচার যা NLP-তে বিপ্লব এনেছে (2017 সালে Google এর "Attention is All You Need" পেপার থেকে)। ChatGPT, GPT-4 ইত্যাদি এই মডেলের ব্যবহারিক প্রয়োগ। এই ধরনের প্রশ্নে সবসময় "Generative" এবং "Pre-trained" শব্দ দুটো মনে রাখাই যথেষ্ট।

38. **What s the axon of neural network do?** *[BCC Assistant Programmer 11.11.2023 compact it 36 (ET: N/A)]*  
   **Ans:** The function of the axon to transmit information to different neurons.

   answer: The axon transmits the neuron's output signal to other neurons  
   explanation: বায়োলজিক্যাল নিউরনে Axon হলো সেই লম্বা তন্তু (fiber) যা নিউরনের body থেকে output সিগন্যাল বহন করে পরবর্তী নিউরনের Dendrite-এ পৌঁছে দেয়। Artificial Neural Network (ANN)-এ এই ধারণাটি অনুকরণ করা হয়েছে — একটি নিউরনের output পরবর্তী লেয়ারের নিউরনগুলোতে weighted connection-এর মাধ্যমে পৌঁছায়। অন্যদিকে Dendrites অন্য নিউরন থেকে input সংগ্রহ করে এবং Cell body (Soma) সিগন্যাল প্রক্রিয়া করে। পরীক্ষায় যদি জিজ্ঞেস করে "কোন অংশ signal receive করে?" — উত্তর Dendrite; "কোন অংশ signal transmit করে?" — উত্তর Axon।

39. **What does the axon of a neural network (neuron) do?** *[BCC Assistant Programmer 11.11.2023 nipu bhai mcq 910]*  

   explanation: **Answer: The axon carries the signal away from the neuron's cell body.**

   In a biological neuron, dendrites receive signals, the cell body (soma) adds them up, and the axon carries the resulting electrical (nerve) signal out to other neurons through synapses. In an artificial neural network, the axon corresponds to the neuron's output connection that passes its value to the next layer.

40. **What is ChatGPT?** *[BPDB Assistant Engineer (CSE) 24.02.2023 compact it 29 (ET: BUET)]*  
   Chatboot

   answer: ChatGPT is an AI chatbot  
   explanation: ChatGPT হলো OpenAI তৈরি একটি AI-চালিত conversational chatbot যা GPT (Generative Pre-trained Transformer) মডেলের উপর ভিত্তি করে কাজ করে এবং RLHF (Reinforcement Learning from Human Feedback) পদ্ধতিতে fine-tune করা হয়েছে। ইউজার যেকোনো প্রশ্ন বা নির্দেশ (prompt) দিলে এটি মানুষের মতো সাবলীল ভাষায় উত্তর, ব্যাখ্যা, কোড, অনুবাদ, সারাংশ ইত্যাদি তৈরি করতে পারে। এটি একটি "generative AI" এর উদাহরণ কারণ এটি নতুন কন্টেন্ট তৈরি করে। পরীক্ষায় "chatbot", "AI assistant", "LLM-based tool" — এই ধারণাগুলো ChatGPT-এর সাথে সম্পর্কিত।

41. **Which language uses in AI?** *[BREB Assistant Programmer 2023 compact it 32 (ET: N/A)]*  
   (a) Prolog  
   (b) Python  
   (c) Java  
   (d) C

   answer: a — Prolog  
   explanation: Prolog (Programming in Logic) হলো আর্টিফিশিয়াল ইন্টেলিজেন্স (AI) এর জন্য বিশেষভাবে ডিজাইন করা একটি ক্লাসিক লজিক-প্রোগ্রামিং ল্যাঙ্গুয়েজ, যা ১৯৭০ এর দশকে তৈরি হয় এবং মূলত নলেজ রিপ্রেজেন্টেশন, এক্সপার্ট সিস্টেম, প্রাকৃতিক ভাষা প্রক্রিয়াকরণ (NLP) ও থিওরেম প্রুভিংয়ে ব্যবহৃত হতো। পরীক্ষায় এই প্রশ্নের উত্তর Prolog কারণ এটি traditional/classical AI-এর ভাষা এবং অপশনগুলোতে Python না থাকলে Prolog-ই সঠিক। যদিও বর্তমান সময়ে Python তার বিশাল library ecosystem (TensorFlow, PyTorch, scikit-learn) এর কারণে AI ও ML-এ সবচেয়ে জনপ্রিয়, কিন্তু traditional AI-এর ভাষা হিসেবে Prolog এবং LISP-কেই স্বীকৃতি দেওয়া হয়।

42. **What is Artificial Intelligence?** *[BPSC (Ministry) Assistant Maintenance Engineer 2022 compact it 45 (ET: N/A)], [BPSC (Ministry) Assistant Maintenance Engineer 2022 nipu bhai mcq 915]*  
    (ক) Making a machine intelligent  
    (খ) Putting your intelligence into computer  
    (গ) Programming with you own intelligence  
    (ঘ) Putting more memory into computer

    answer: ক — Making a machine intelligent  
    explanation: Artificial Intelligence (AI) বা কৃত্রিম বুদ্ধিমত্তা হলো কম্পিউটার বিজ্ঞানের একটি শাখা যার লক্ষ্য হলো মেশিনকে এমনভাবে তৈরি করা যাতে সে মানুষের মতো বুদ্ধিবৃত্তিক কাজ — যেমন চিন্তাভাবনা, শেখা, সিদ্ধান্ত নেওয়া, ভাষা বোঝা, সমস্যা সমাধান করতে পারে। সহজ কথায়, একটি মেশিনকে intelligent করে তোলাই AI-এর মূল উদ্দেশ্য। option (খ) ভুল কারণ AI মানুষের মস্তিষ্ক computer-এ ঢোকানো নয়, বরং machine-এ intelligence তৈরি করা। ১৯৫৬ সালে John McCarthy প্রথম "Artificial Intelligence" শব্দটি ব্যবহার করেন।

43. **Which of the following neural networks uses supervised learning?** *[Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 compact it 106 (ET: N/A)], [Sonali Bank and BDBL Senior Officer (IT) 25.09.2021 nipu bhai mcq 935]*  
    (a) Multilayer perceptron  
    (b) Self organizing feature map  
    (c) Hopfield network  
    (d) a and c

    answer: a — Multilayer perceptron  
    explanation: Multilayer Perceptron (MLP) হলো একটি feedforward artificial neural network যা Input layer, একাধিক Hidden layer এবং Output layer নিয়ে গঠিত এবং এটি Supervised Learning (labeled data দিয়ে training) ব্যবহার করে — Backpropagation অ্যালগরিদমের মাধ্যমে weights আপডেট হয়। অন্যদিকে Self-Organizing Map (SOM) বা Kohonen Network হলো Unsupervised learning-এর উদাহরণ যা ডেটার ক্লাস্টার খোঁজে, আর Hopfield Network হলো Recurrent Network যা associative memory হিসেবে কাজ করে এবং এটিও unsupervised। পরীক্ষায় "supervised neural network" বললে MLP বা Perceptron মনে রাখবে।

44. **K nearest neighbor algorithm is part of:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
    a) Clustering algorithm  
    b) classification algorithm  
    c) association algorithm  
    d) None of these

    answer: b — classification algorithm  
    explanation: K-Nearest Neighbor (KNN) হলো একটি simple কিন্তু কার্যকর Supervised Machine Learning অ্যালগরিদম যা Classification এবং Regression উভয় কাজে ব্যবহৃত হয়, তবে মূলত classification-এর জন্য পরিচিত। এটি কাজ করে এভাবে: একটি নতুন ডেটা পয়েন্ট আসলে training data-র মধ্যে সবচেয়ে কাছের K-টি প্রতিবেশী (neighbor) খোঁজে (Euclidean distance বা অন্য metric দিয়ে) এবং সেই K-টির মধ্যে সংখ্যাগরিষ্ঠ class-কে নতুন পয়েন্টের class হিসেবে নির্ধারণ করে। এটি "lazy learner" কারণ training-এ কোনো model তৈরি করে না, বরং সরাসরি data store করে রাখে।

45. **If the class levels of training data set are unknown in machine learning, then it is called:** *[Combined 2 Banks Senior Officer (IT) 2020 compact it 172 (ET: N/A)]*  
    a) classification  
    b) clustering  
    c) association  
    d) reinforcement learning

    answer: b — clustering  
    explanation: যখন training dataset-এ আউটপুট লেবেল বা class level জানা থাকে না (অর্থাৎ labeled data নেই), তখন তা Unsupervised Learning-এর আওতায় পড়ে এবং এই ধরনের task-কে Clustering বলা হয়। Clustering অ্যালগরিদম ডেটার মধ্যে স্বাভাবিক প্যাটার্ন ও সাদৃশ্য খুঁজে বের করে ডেটাকে অর্থবহ গ্রুপে (clusters) ভাগ করে — কোনো পূর্বনির্ধারিত লেবেল ছাড়াই। উদাহরণ: K-Means, DBSCAN, Hierarchical Clustering। Classification-এ লেবেল জানা থাকে (Supervised), Association পণ্য সম্পর্ক খোঁজে, Reinforcement Learning-এ reward system থাকে — কিন্তু unknown class level মানেই Clustering।

46. **Hill climbing search এর প্রধান সমস্যা কোনটি?** *[BPSC Assistant Programmer (Dept. of ICT) 2020 compact it 188 (ET: N/A)]*  
    A) Local Maxima  
    B) Infinite loop  
    C) No Solution  
    D) Slowness

    answer: A — Local Maxima  
    explanation: Hill Climbing হলো একটি heuristic search অ্যালগরিদম যা সবসময় বর্তমান অবস্থান থেকে সবচেয়ে ভালো পরবর্তী পদক্ষেপ নেয় (greedy approach)। এর প্রধান সমস্যা হলো Local Maxima — এমন একটি বিন্দু যেটি তার আশেপাশের বিন্দুগুলোর মধ্যে সর্বোচ্চ কিন্তু সম্পূর্ণ search space-এর সর্বোচ্চ (Global Maxima) নয়। একবার Local Maxima-তে পৌঁছালে অ্যালগরিদম আর এগোতে পারে না এবং সেখানেই আটকে যায়, ফলে optimal solution মিস হয়। এছাড়া Plateaus (সমতল অঞ্চল যেখানে সব দিকের মান সমান) এবং Ridges-ও সমস্যা তৈরি করে। এই সমস্যা সমাধানে Simulated Annealing বা Random Restart Hill Climbing ব্যবহার করা হয়।

47. **Which one is not part of learning phase of machine learning?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
    A) Collect data  
    B) Training data  
    C) Algorithm  
    D) Model

    answer: D — Model  
    explanation: মেশিন লার্নিং-এর Learning Phase (ট্রেইনিং ফেজ)-এ মূল ধাপগুলো হলো: (১) Data Collection — বিভিন্ন উৎস থেকে raw data সংগ্রহ, (২) Data Preprocessing — data পরিষ্কার করা ও রূপান্তর করা, (৩) Algorithm নির্বাচন — কোন learning algorithm ব্যবহার হবে তা ঠিক করা, (৪) Training — algorithm কে data দিয়ে শেখানো। 'Model' হলো এই সম্পূর্ণ learning phase-এর শেষ ফলাফল বা output — এটি কোনো ধাপ নয়, বরং ধাপগুলো সম্পন্ন হওয়ার পরে যা পাওয়া যায়। Trained model পরবর্তীতে নতুন data-তে prediction বা inference করার জন্য ব্যবহৃত হয়।

48. **Market basket analysis is part of:** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 157 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 962], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 998]*  
    A) Classification  
    B) Regression  
    C) Clustering  
    D) Association

    answer: D — Association  
    explanation: Market Basket Analysis হলো একটি ডেটা মাইনিং টেকনিক যা Association Rule Learning-এর উপর ভিত্তি করে কাজ করে — এটি বিশ্লেষণ করে কোন পণ্যগুলো একসাথে কেনা হওয়ার সম্ভাবনা বেশি (যেমন: যারা ব্রেড কেনে তারা ৭০% ক্ষেত্রে বাটারও কেনে)। এর জনপ্রিয় অ্যালগরিদম হলো Apriori এবং FP-Growth। এটি e-commerce recommendation (Amazon-এর "Customers who bought this also bought"), supermarket shelf arrangement-এ ব্যবহৃত হয়। Classification labeled data কে ভাগ করে, Regression সংখ্যাসূচক মান পূর্বাভাস দেয়, Clustering unlabeled data কে গ্রুপ করে — এগুলো Association এর কাজ নয়।

49. **Which programming language is used extensively for Artificial Intelligence (AI)?** *[Sonali & Janata Bank Ltd. Officer (IT) 2020 compact it 160 (ET: N/A)], [Combined Bank Officer (IT) 2020 nipu bhai mcq 963], [Sonali & Janata Bank Ltd. Officer (IT) 2020 nipu bhai mcq 1000]*  
    A) C  
    B) Java  
    C) J2EE  
    D) Prolog

    answer: D — Prolog  
    explanation: Prolog (Programming in Logic) হলো ঐতিহ্যগতভাবে AI-এর জন্য ব্যাপকভাবে ব্যবহৃত একটি declarative logic programming language, যেখানে programmer facts ও rules সংজ্ঞায়িত করে এবং Prolog নিজে সমাধান খোঁজে। এটি Expert System (যেমন চিকিৎসা রোগ নির্ণয় সিস্টেম), natural language processing, theorem proving ইত্যাদিতে ব্যবহৃত হয়। J2EE হলো Java EE framework (web/enterprise), C ও Java general-purpose language। বর্তমানে Python ML/AI-এ সবচেয়ে বেশি ব্যবহৃত হলেও, এই অপশন সেটে Prolog-ই সঠিক কারণ এটি classical AI-এর জন্য specially designed।

50. **Hill climbing search is a?** *[BPSC Assistant Programmer 2020 nipu bhai mcq 483]*  
   (a) Local Maxima  
   (b) Infinite loop  
   (c) Demand Priority  
   (d) No Solution

   answer: a — Local Maxima  
   explanation: Hill climbing keeps moving to a better neighbouring state and stops when no neighbour is better, so it can settle on a local maximum rather than the global one.

51. **নিচের কোনটি Genetic algorithm এর একটি operator?** *[BPSC Assistant Network Engineer 2019 compact it 196 (ET: N/A)]*  
    A) Mutation  
    B) Population  
    C) Gene  
    D) Individual

    answer: A — Mutation  
    explanation: Genetic Algorithm (GA) হলো ডারউইনের বিবর্তনবাদ (Theory of Evolution) থেকে অনুপ্রাণিত একটি optimization অ্যালগরিদম। এর তিনটি মূল Operator হলো: (১) Selection — সবচেয়ে যোগ্য সমাধান (fittest individuals) বেছে নেওয়া, (২) Crossover/Recombination — দুটি parent সমাধান মিলিয়ে নতুন offspring সমাধান তৈরি করা, (৩) Mutation — সমাধানের মধ্যে র‍্যান্ডম ছোট পরিবর্তন আনা যাতে diversity বজায় থাকে এবং local optima থেকে বের হওয়া যায়। Population (সমাধানের সমষ্টি), Gene (সমাধানের উপাদান), Individual (একটি সমাধান) হলো GA-র উপাদান বা terminology, কিন্তু operator নয় — Operator মানে যে কর্মকাণ্ড সম্পন্ন হয়।

52. **In machine learning, supervised learning means:** *[49th Special BCS nipu bhai mcq 688], [49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) Training with unlabeled data  
   (b) No training is required  
   (c) Training with labeled data  
   (d) Only reinforcement signals are used

   answer: c — Training with labeled data  
   explanation: Training with labeled data In supervised learning, the model is trained using labeled data, where both input and correct output are provided. Unlabeled data → Unsupervised learning No training → Incorrect Reinforcement signals → Reinforcement learning

53. **Which one is a supervised learning algorithm?** *[49th Special BCS (Computer Science) nipu bhai mcq 839], [49th Special BCS nipu bhai mcq 688]*  
   (a) K-means  
   (b) Decision tree  
   (c) Apriori  
   (d) DBSCAN

   answer: b — Decision tree  
   explanation: Supervised Learning is a method in Machine Learning where the model is trained using labelled data. Each training example contains input data and the correct output (label). In a Decision Tree model, the training dataset contains both input features and their corresponding correct outputs (labels). It builds a tree structure to make predictions (classification or regression). \*\*Options:\*\* \*\*K-means →\*\* Unsupervised (Clustering) \*\*Decision Tree →\*\* Supervised Learning \*\*Apriori Algorithm →\*\* Unsupervised (Association rule learning) \*\*DBSCAN →\*\* Unsupervised (Clustering)

54. **______ method is a first order optimization method** *[49th Special BCS (Computer Science) nipu bhai mcq 828]*  
   (a) Newton  
   (b) Quasi-Newton  
   (c) Gradient descent  
   (d) Conjugate gradient

   answer: c — Gradient descent  
   explanation: In Optimization: First-order methods use only the first derivative (gradient). Second-order methods use second derivatives (Hessian). \*\*Method types:\*\* | Method | Type | |---|---| | Newton | Second order | | Quasi-Newton | Approximate second order | | Gradient Descent | First order | | Conjugate Gradient | Usually treated as higher/advanced method | Optimization methods are grouped into first-order or second-order based on the mathematical derivatives (calculus) they use: - Gradient Descent (First-Order): This method uses only the first derivative (gradient) of the function to find the lowest point (minimum value). Because it only looks at the first slope, it is a first-order optimization method. - Newton and Quasi-Newton (Second-Order): These methods use both the first derivative and the second derivative (Hessian Matrix) to find the quickest path. Therefore, they are second-order methods. - Conjugate Gradient: This is an advanced method that usually relies on second-order properties to find the best path.

55. **Alpha-Beta pruning can:** *[49th Special BCS (Computer Science) nipu bhai mcq 845]*  
   (a) change the final minimax result  
   (b) Only reduces the number of nodes evaluated  
   (c) increase the depth of the tree

   answer: b — Only reduces the number of nodes evaluated  
   explanation: Alpha-Beta pruning is an optimization of the Minimax algorithm used in game trees. It eliminates branches that cannot affect the final decision, thus reducing the number of nodes evaluated. It does NOT change the final minimax result; the outcome remains the same as plain minimax. It does not increase depth or branching factor; it only improves efficiency.

56. **A\\* search algorithm is:** *[49th Special BCS (Computer Science) nipu bhai mcq 841]*  
   (a) only complete but not optimal  
   (b) only optimal but not complete  
   (c) complete and optimal if the heuristic is admissible  
   (d) neither optimal nor complete

   answer: c — complete and optimal if the heuristic is admissible  
   explanation: The A\\\* search algorithm uses a heuristic function to find the shortest path. If the heuristic is admissible (never overestimates the actual cost), then A\\\* will: Always find a solution → Complete Find the best/shortest solution → Optimal
