<!-- TOC START -->
**Table of Contents** — 7 subtopics · 86 questions

MCQ **practice questions** for **AI & Machine Learning**, transcribed from the Nipu bhai book - with answers and explanations. These came from no real exam, so under RULE 1c they belong in `practice mcq questions/` once reviewed and are never counted in the previous-year count reports.

- [Machine Learning Concepts (22)](#machine-learning-concepts-22)
- [AI Fundamentals & Languages (19)](#ai-fundamentals--languages-19)
- [Intelligent Agents & Environments (11)](#intelligent-agents--environments-11)
- [NLP, Vision & Robotics (11)](#nlp-vision--robotics-11)
- [Neural Networks & Deep Learning (10)](#neural-networks--deep-learning-10)
- [Expert Systems & Knowledge Representation (7)](#expert-systems--knowledge-representation-7)
- [Search & Problem Solving (6)](#search--problem-solving-6)

<!-- TOC END -->

---

## Machine Learning Concepts (22)

1. **Which of the following are valid Machine Learning algorithms?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Linear Regression  
   (b) K-Means Clustering  
   (c) Naive Bayes  
   (d) All of the above

   answer: d — All of the above  
   explanation: \*\*Linear Regression\*\* → Supervised learning (regression) \*\*K-Means Clustering\*\* → Unsupervised learning \*\*Naive Bayes\*\* → Supervised learning (classification) All are standard machine learning algorithms, hence All of the above.

2. **Which learning type uses labeled input-output pairs?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Semi-supervised learning

   answer: a — Supervised learning  
   explanation: Supervised learning uses labeled datasets to learn the mapping from input to output.

3. **A self-driving car learning through rewards and penalties uses:** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Semi-supervised learning

   answer: c — Reinforcement learning  
   explanation: Reinforcement learning involves learning by interacting with an environment and receiving rewards or penalties.

4. **Principal Component Analysis (PCA) is used for:** *[nipu bhai mcq 694], [nipu bhai mcq 699]*  
   (a) Classification  
   (b) Dimensionality reduction  
   (c) Clustering only  
   (d) Reinforcement learning

   answer: b — Dimensionality reduction  
   explanation: PCA reduces the number of features while retaining important information, commonly used for data visualization and compression.

5. **Max pooling layers in CNN are primarily used to:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) Increase dataset size  
   (b) Reduce spatial dimensions and computation  
   (c) Improve model interpretability  
   (d) Encode categorical features

   answer: b — Reduce spatial dimensions and computation  
   explanation: Pooling layers reduce the size of feature maps, lowering computation and helping prevent overfitting.

6. **Over fitting occurs when:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) The model is too simple  
   (b) The model captures noise and performs poorly on unseen data  
   (c) Training data is insufficient  
   (d) Features are scaled incorrectly

   answer: b — The model captures noise and performs poorly on unseen data  
   explanation: Over fitting happens when a model learns the noise in training data instead of general patterns.

7. **In a confusion matrix, precision measures:** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) The proportion of actual positives correctly predicted  
   (b) The proportion of predicted positives that are correct  
   (c) The proportion of negatives predicted correctly  
   (d) The proportion of total predictions correct

   answer: b — The proportion of predicted positives that are correct  
   explanation: Precision is TP / (TP + FP), measuring accuracy of positive predictions.

8. **Which technique balances imbalanced datasets by generating synthetic samples?** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) Under sampling  
   (b) SMOTE (Synthetic Minority Over-sampling Technique)  
   (c) Feature scaling  
   (d) PCA

   answer: b — SMOTE (Synthetic Minority Over-sampling Technique)  
   explanation: SMOTE creates synthetic minority class samples to balance the dataset.

9. **LIME explains model predictions by:** *[nipu bhai mcq 695], [nipu bhai mcq 700]*  
   (a) Creating a simple interpretable model around a single prediction  
   (b) Reducing dataset size  
   (c) Visualizing feature maps  
   (d) Generating synthetic data

   answer: a — Creating a simple interpretable model around a single prediction  
   explanation: LIME provides local explanations by approximating the model near one data point.

10. **Grad-CAM is mainly used for:** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Tabular data analysis  
   (b) Highlighting important regions in images in deep learning models  
   (c) Clustering data points  
   (d) Reducing feature dimensions

   answer: b — Highlighting important regions in images in deep learning models  
   explanation: Grad-CAM produces heatmaps showing which image regions influenced predictions.

11. **Which metric is the harmonic mean of precision and recall?** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Accuracy  
   (b) Recall  
   (c) F1-score  
   (d) Specificity

   answer: c — F1-score  
   explanation: F1-score balances precision and recall using the harmonic mean.

12. **Which type of AI learning combines a small amount of labeled data with large unlabeled data?** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Semi-supervised learning  
   (d) Reinforcement learning

   answer: c — Semi-supervised learning  
   explanation: Semi-supervised learning uses both labeled and unlabeled data to improve learning.

13. **Pretrained models are used because they:** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) Always reduce model accuracy  
   (b) Reduce training time and require less data  
   (c) Replace the need for testing  
   (d) Only work for image classification

   answer: b — Reduce training time and require less data  
   explanation: Pretrained models accelerate learning by providing features learned from large datasets.

14. **Which is considered the branch of Artificial Intelligence?** *[nipu bhai mcq 697]*  
   (a) Cyber Forensics  
   (b) Machine Learning  
   (c) Network Design  
   (d) Full-stack Developer

   answer: b — Machine Learning  
   explanation: Machine Learning is a core branch of AI that enables systems to learn from data and improve their performance without being explicitly programme. It is widely used in prediction, classification, and pattern recognition.

15. **Customer segmentation without labeled data is an example of:** *[nipu bhai mcq 699]*  
   (a) Supervised learning  
   (b) Unsupervised learning  
   (c) Reinforcement learning  
   (d) Transfer learning

   answer: b — Unsupervised learning  
   explanation: Unsupervised learning finds patterns or clusters in data without predefined labels.

16. **Which algorithm is commonly used for image classification in supervised learning?** *[nipu bhai mcq 699]*  
   (a) Linear regression  
   (b) Decision tree  
   (c) k-Nearest Neighbors (k-NN)  
   (d) All of the above

   answer: d — All of the above  
   explanation: Linear regression (for regression tasks), decision trees, and k-NN can all be applied in image classification depending on feature representation.

17. **Which of the following is a reinforcement learning algorithm?** *[nipu bhai mcq 699]*  
   (a) Q-Learning  
   (b) Linear Regression  
   (c) Logistic Regression  
   (d) K-Means Clustering

   answer: a — Q-Learning  
   explanation: Q-Learning is a reinforcement learning algorithm that learns optimal actions in a given state.

18. **Which of the following is a generative AI application?** *[nipu bhai mcq 700]*  
   (a) ChatGPT  
   (b) Random Forest  
   (c) k-Means Clustering  
   (d) Decision Tree

   answer: a — ChatGPT  
   explanation: Generative AI creates new content; ChatGPT generates human-like text.

19. **Decision trees are considered interpretable because:** *[nipu bhai mcq 701]*  
   (a) They use ensemble methods  
   (b) They split data into branches using simple if–then–else rules  
   (c) They require large datasets  
   (d) They are black-box models

   answer: b — They split data into branches using simple if–then–else rules  
   explanation: Decision trees provide a human-readable decision path.

20. **Explainable AI (XAI) helps in:** *[nipu bhai mcq 701]*  
   (a) Making black-box models more transparent and interpretable  
   (b) Increasing training dataset size  
   (c) Removing noise from features  
   (d) Reducing computational requirements

   answer: a — Making black-box models more transparent and interpretable  
   explanation: XAI provides transparency and interpretability for models that are otherwise difficult to understand.

21. **Which of the following produces hypotheses that are easy to read for humans?** *[nipu bhai mcq 702]*  
   (a) Machine Learning  
   (b) ILP  
   (c) First-order logic  
   (d) Propositional logic

   answer: b — ILP  
   explanation: ILP (Inductive logic programming) is a subfield of artificial intelligence. Because ILP can participate in the scientific cycle of experimentation So that it can produce a flexible structure.

22. **Which ML type uses labeled training data?** *[nipu bhai mcq 765]*  
   (a) Unsupervised learning  
   (b) Reinforcement learning  
   (c) Supervised learning  
   (d) Semi-random learning

   answer: c — Supervised learning  
   explanation: Supervised Learning-এ input-এর সাথে correct output/label দেওয়া থাকে। \*\*Example:\*\* Input: House features Label: House price Model শেখে: Input → Expected Output ## Combined Bank — Assistant Programmer- 25106 — Date: 31.10.2026 (Time: 1 Hour, Marks: 100)

## AI Fundamentals & Languages (19)

1. **The main goal of numerical analysis is:** *[nipu bhai mcq 676]*  
   (a) Exact solution  
   (b) Approximate solution  
   (c) Avoid math  
   (d) None

   answer: b — Approximate solution  
   explanation: Numerical analysis gives \*\*approximate solutions\*\* where exact solutions are hard/impossible. ## Artificial Intelligence

2. **What is the primary goal of Artificial Intelligence?** *[nipu bhai mcq 689], [nipu bhai mcq 692], [nipu bhai mcq 699]*  
   (a) To create systems that require human input to operate  
   (b) To develop systems that simulate human intelligence processes  
   (c) To replace all jobs currently performed by humans  
   (d) To enhance computer processing speeds

   answer: b — To develop systems that simulate human intelligence processes  
   explanation: ## Artificial Intelligence – MCQs with Detailed Explanations

3. **What is meant by Artificial Intelligence?** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) A field aiming to make humans more intelligent  
   (b) A field aiming to improve security  
   (c) A field aiming to mine the data  
   (d) A field aiming to develop intelligent machines

   answer: d — A field aiming to develop intelligent machines  
   explanation: Artificial Intelligence focuses on building machines and systems capable of performing tasks that normally require human intelligence, such as reasoning, learning, problem-solving, perception, and decision-making.

4. **What is the main aim of Artificial Intelligence?** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) To solve real-world issues  
   (b) To explain different sorts of intelligence  
   (c) To solve artificial problems  
   (d) To obtain information about scientific causes

   answer: b — To explain different sorts of intelligence  
   explanation: One of the primary goals of AI is to understand and model various types of intelligence so that machines can replicate or simulate intelligent behavior.

5. **Artificial Intelligence is classified into ____ category processes.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) 2  
   (b) 5  
   (c) 3  
   (d) 4

   answer: c — 3  
   explanation: AI processes are commonly categorized into sensing (perception), reasoning (decision-making), and acting (execution of actions).

6. **Which of the following are the proposition symbols in Artificial Intelligence?** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) true, false, and null  
   (b) true  
   (c) false  
   (d) true and false

   answer: d — true and false  
   explanation: In propositional logic, which is used in AI, statements are represented using two truth values: true and false.

7. **____ is a component of AI.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Training  
   (b) Designing  
   (c) Learning  
   (d) Puzzling

   answer: c — Learning  
   explanation: Learning allows AI systems to improve their performance over time by gaining knowledge from data and experience.

8. **____ was originally called ‘the Imitation game’.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) The Turing Test  
   (b) LISP  
   (c) The Halting Problem  
   (d) None of the above

   answer: a — The Turing Test  
   explanation: Alan Turing proposed the Imitation Game to determine whether a machine can exhibit intelligent behavior equivalent to a human.

9. **____ are the compositions for Artificial Intelligence Agents.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Only Program  
   (b) Only Architecture  
   (c) Both Program and Architecture  
   (d) None of the above

   answer: c — Both Program and Architecture  
   explanation: An AI agent consists of a program that runs on a specific architecture to perceive and act in an environment.

10. **____ is an example of an Artificial Intelligence Agent.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Human  
   (b) Autonomous spacecraft  
   (c) Robot  
   (d) All of the above

   answer: d — All of the above  
   explanation: Any entity that perceives its environment and acts upon it can be considered an AI agent.

11. **Who is known as the inventor of Artificial Intelligence?** *[nipu bhai mcq 697]*  
   (a) Charles Babbage  
   (b) John McCarthy  
   (c) Alan Turing  
   (d) Andrew Ng

   answer: b — John McCarthy  
   explanation: John McCarthy is widely regarded as the father of Artificial Intelligence. He coined the term 'Artificial Intelligence' in 1956 during the Dartmouth Conference. His work laid the foundation for AI as an academic discipline, and he contributed significantly through concepts like Lisp programming language and formal reasoning systems.

12. **____ is the common language for AI.** *[nipu bhai mcq 697]*  
   (a) Lisp  
   (b) Python  
   (c) PHP  
   (d) Java

   answer: b — Python  
   explanation: Python is widely used in AI due to its simplicity, extensive libraries (such as TensorFlow, PyTorch, and Scikit-learn), and strong community support.

13. **Which of the following is not the commonly used  programming language for Artificial Intelligence?** *[nipu bhai mcq 701]*  
   (a) Perl  
   (b) Java  
   (c) PROLOG  
   (d) LISP

   answer: a — Perl  
   explanation: Perl is a scripting language. Whereas other programming languages are used to program AI machines.

14. **What is the name of the Artificial Intelligence system developed by Daniel Bobrow?** *[nipu bhai mcq 702]*  
   (a) program known as BACON  
   (b) system known as STUDENT  
   (c) program known as SHRDLU  
   (d) system known as SIMD

   answer: b — system known as STUDENT  
   explanation: STUDENT is the name of the Artificial Intelligence system developed by Daniel Bobrow in 1964. Daniel Bobrow had used LISP programming language to write this AI program for his PhD thesis.

15. **On which of the following approach A basic line following robot is based?** *[nipu bhai mcq 702]*  
   (a) Applied approach  
   (b) Weak approach  
   (c) Strong approach  
   (d) Cognitive approach

   answer: b — Weak approach  
   explanation: Weak approach is concerned with the development of a computer-based artificial intelligence that can behave intelligently but cannot really reason or solve issues. According to Weak approach, properly configured computers can mimic human intellect.

16. **Artificial Intelligence has evolved extremely in all the fields except for ________** *[nipu bhai mcq 702]*  
   (a) Web mining  
   (b) Construction of plans in real time dynamic systems  
   (c) Understanding natural language robustly  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Artificial Intelligence is used in all the fields to make work easier and complete the work before the deadline. However, it could not excel in these fields. Hence, these areas need more focus for improvements.

17. **Which of the following is an expansion of Artificial Intelligence application?** *[nipu bhai mcq 702]*  
   (a) Game Playing  
   (b) Planning and Scheduling  
   (c) Diagnosis  
   (d) All of the entioned

   answer: d — All of the entioned  
   explanation: In recent days AI is used in all sectors in different forms. All sectors require intelligence and automation for its working.

18. **What is the name of Artificial Intelligence which allows machines to handle vague information with a deftness that mimics human intuition?** *[nipu bhai mcq 702]*  
   (a) Human intelligence  
   (b) Boolean logic  
   (c) Functional logic  
   (d) Fuzzy logic

   answer: d — Fuzzy logic  
   explanation: Many popular goods, such as microwave ovens, cars, and plug-in circuit boards for desktop PCs, employ the first widely-used commercial form of Artificial Intelligence. It enables robots to handle ambiguous data with a dexterity that resembles human intuition.

19. **What is the total number of quantification available in artificial intelligence?** *[nipu bhai mcq 702]*  
   (a) 4  
   (b) 3  
   (c) 1  
   (d) 2

   answer: d — 2  
   explanation: There are two types of quantification. They are: a) Universal b) Existential

## Intelligent Agents & Environments (11)

1. **In case a machine is capable of changing its course of action based on the external environment without any external help then the machine is called ____.** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) Intelligent  
   (b) Mobile  
   (c) Both A and B  
   (d) None of the above

   answer: a — Intelligent  
   explanation: An intelligent machine can perceive its environment, make decisions, and adapt its actions autonomously without human intervention.

2. **____ is considered a type of artificial intelligence agent.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Simple Reflex AI Agent  
   (b) Learning AI Agent  
   (c) Goal-Based AI Agent  
   (d) All of the above

   answer: d — All of the above  
   explanation: AI agents are classified into multiple types including simple reflex, model-based, goal-based, utility-based, and learning agents.

3. **AI agent can interact with its environment by using ____.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) only perceivers  
   (b) only sensors  
   (c) sensors and perceivers  
   (d) None of the above

   answer: c — sensors and perceivers  
   explanation: Sensors allow an agent to perceive the environment, while actuators (perceivers) help it take actions.

4. **There are ____ types of observing environments?** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) 4  
   (b) 3  
   (c) 2  
   (d) 0

   answer: c — 2  
   explanation: Environments are classified as fully observable or partially observable depending on how much information is available to the agent.

5. **____ environment is considered strategic.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Partial  
   (b) Stochastic  
   (c) Deterministic  
   (d) Rational

   answer: c — Deterministic  
   explanation: In a deterministic environment, the outcome is completely determined by the current state and action, making it suitable for strategic planning.

6. **Which of the following is the function of an AI Agent?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) To map the percept sequence to an action  
   (b) To map the goal sequence to an action  
   (c) To work without direct interference from humans  
   (d) To map the environment sequence to an action

   answer: a — To map the percept sequence to an action  
   explanation: The primary function of an AI agent is to perceive its environment and choose appropriate actions based on those perceptions.

7. **Which of the following is a type of artificial intelligence agent?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Learning AI Agent  
   (b) Simple Reflex AI Agent  
   (c) Goal-Based AI Agent  
   (d) All of the above

   answer: d — All of the above  
   explanation: AI agents are categorized based on how they perceive and act: Simple Reflex Agent acts based on current perception. Goal-Based Agent acts to achieve specific goals. Learning Agent improves performance through experience. All listed are valid AI agent types, so the answer is All of the above.

8. **Which type of AI agent acts only on the current percept without considering the past?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Model-based agent  
   (b) Simple reflex agent  
   (c) Goal-based agent  
   (d) Learning agent

   answer: b — Simple reflex agent  
   explanation: Simple reflex agents make decisions solely based on the current input and ignore history.

9. **A GPS navigation system is an example of which type of AI agent?** *[nipu bhai mcq 693], [nipu bhai mcq 699]*  
   (a) Utility-based agent  
   (b) Goal-based agent  
   (c) Simple reflex agent  
   (d) Learning agent

   answer: b — Goal-based agent  
   explanation: Goal-based agents take actions to achieve a specific goal; GPS navigates to reach a destination.

10. **In AI, which of the following is an example of a model-based agent?** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Thermostat  
   (b) Robot vacuum cleaner  
   (c) Movie recommendation system  
   (d) Simple reflex wiper system

   answer: b — Robot vacuum cleaner  
   explanation: Model-based agents maintain internal state and track the environment to make decisions.

11. **Which of the following is an example of artificial intelligent agent/agents?** *[nipu bhai mcq 702]*  
   (a) Autonomous Spacecraft  
   (b) Human  
   (c) Robot  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: Humans can be considered agents. Sensors include eyes, ears, skin, taste buds, and so on, whereas effectors include hands, fingers, legs, and mouth. Agents are robots. Sensors on robots might include a camera, sonar, infrared, bumper, and so on. Actuators can include grippers, wheels, lights, speakers, and other components. Based on its senses, autonomous spacecraft makes decisions on its own.

## NLP, Vision & Robotics (11)

1. **On which approach the face recognition system is based?** *[nipu bhai mcq 690], [nipu bhai mcq 698]*  
   (a) Weak AI Approach  
   (b) Cognitive AI Approach  
   (c) Strong AI Approach  
   (d) Applied AI Approach

   answer: d — Applied AI Approach  
   explanation: Face recognition systems are developed for practical, real-world use, making them examples of applied AI.

2. **____ is considered the expansion of Artificial intelligence applications.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Planning and Scheduling  
   (b) Diagnosis  
   (c) Game Playing  
   (d) All of the above

   answer: d — All of the above  
   explanation: AI applications span across planning, medical diagnosis, gaming, robotics, and many other domains.

3. **Which of the following are valid 3D image processing techniques?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Motion  
   (b) Texture  
   (c) Contour  
   (d) All of the above

   answer: d — All of the above  
   explanation: In 3D image processing: Motion analysis is used in video and depth-based processing. Texture describes surface properties in 3D objects. Contour helps define object boundaries and shapes. All are valid techniques, so the correct choice is all of the above.

4. **____ is not an application of AI.** *[nipu bhai mcq 697]*  
   (a) Database Management System  
   (b) Digital Assistants  
   (c) Natural Language Processing  
   (d) Computer Vision

   answer: a — Database Management System  
   explanation: DBMS is a traditional software system for managing dat(a) Digital assistants, NLP, and computer vision are direct applications of AI.

5. **The recognition system in AI is of how many types?** *[nipu bhai mcq 698]*  
   (a) 3  
   (b) 1  
   (c) 5  
   (d) 4

   answer: a — 3  
   explanation: The three recognition systems in AI include content-based image retrieval, biometric identification, and handwriting recognition.

6. **Which of the following is NOT a common AI application?** *[nipu bhai mcq 699]*  
   (a) Natural Language Processing (NLP)  
   (b) Robotics  
   (c) Spreadsheet calculations  
   (d) Generative AI

   answer: c — Spreadsheet calculations  
   explanation: Spreadsheet calculations are simple computational tasks and do not require AI; NLP, robotics, and generative AI are actual AI applications.

7. **Which AI concept is focused on analyzing and generating human language?** *[nipu bhai mcq 701]*  
   (a) Expert Systems  
   (b) Machine Learning  
   (c) Generative AI  
   (d) Natural Language Processing (NLP)

   answer: d — Natural Language Processing (NLP)  
   explanation: \*\*Natural Language Processing (NLP):\*\* This field of artificial intelligence is specifically dedicated to giving computers the ability to understand, interpret, manipulate, and generate human (natural) languages, making communication between humans and machines seamless.

8. **What is the function of the system Student?** *[nipu bhai mcq 702]*  
   (a) program that can read algebra word problems only  
   (b) system which can solve algebra word problems but not read  
   (c) system which can read and solve algebra word problems  
   (d) None of the mentioned

   answer: c — system which can read and solve algebra word problems  
   explanation: The system STUDENT developed by Daniel Bobrow was written in LISP to read and solve algebra word problems of high school books. This is referred as the achievement in the field of Natural Language Processing.

9. **Which of the following is not an application of artificial intelligence?** *[nipu bhai mcq 702]*  
   (a) Face recognition system  
   (b) Chatbots  
   (c) LIDAR  
   (d) DBMS

   answer: d — DBMS  
   explanation: Face recognition system, Chatbots, and LIDAR are the various applications of AI in various fields like security system, business, automobiles etc. DBMS is used to store and manipulate data.

10. **What is Machine Translation?** *[nipu bhai mcq 703]*  
   (a) Converts one human language to another  
   (b) Converts human language to machine language  
   (c) Converts any human language to English  
   (d) Converts Machine language to human language

   answer: a — Converts one human language to another  
   explanation: The best known example of machine translation is google translator.

11. **Which of the following includes major tasks of NLP?** *[nipu bhai mcq 703]*  
   (a) Automatic Summarization  
   (b) Discourse Analysis  
   (c) Machine Translation  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: There is even bigger list of tasks of NLP.

## Neural Networks & Deep Learning (10)

1. **Transfer learning in deep learning:** *[nipu bhai mcq 694], [nipu bhai mcq 700]*  
   (a) Trains a model from scratch  
   (b) Reuses knowledge from a pretrained model for a related task  
   (c) Always requires more data than training from scratch  
   (d) Is not applicable to NLP tasks

   answer: b — Reuses knowledge from a pretrained model for a related task  
   explanation: Transfer learning fine-tunes pretrained models for new, related tasks, saving data and computation.

2. **SHAP values are based on:** *[nipu bhai mcq 695], [nipu bhai mcq 701]*  
   (a) Probability theory  
   (b) Game theory  
   (c) Gradient descent  
   (d) PCA

   answer: b — Game theory  
   explanation: SHAP uses game-theoretic concepts to assign contribution values to each feature.

3. **Which of the following deep learning algorithms is used for generating new data?** *[nipu bhai mcq 696], [nipu bhai mcq 701]*  
   (a) CNN  
   (b) RNN  
   (c) GAN  
   (d) LSTM

   answer: c — GAN  
   explanation: Generative Adversarial Networks (GANs) generate realistic new data like images.

4. **Which deep learning model is most suitable for sequential data like text or speech?** *[nipu bhai mcq 699]*  
   (a) CNN  
   (b) RNN  
   (c) Decision Tree  
   (d) Random Forest

   answer: b — RNN  
   explanation: RNNs are designed to handle sequential data, maintaining memory of previous inputs.

5. **Which of the following best describes a Convolutional Neural Network (CNN)?** *[nipu bhai mcq 700]*  
   (a) Processes sequential data  
   (b) Automatically extracts hierarchical features from grid-like data  
   (c) Learns by trial and error using rewards  
   (d) Performs clustering

   answer: b — Automatically extracts hierarchical features from grid-like data  
   explanation: CNNs are specialized for image/video data and automatically learn hierarchical patterns.

6. **The activation function ReLU in CNN is used to:** *[nipu bhai mcq 700]*  
   (a) Reduce input dimensions  
   (b) Introduce non-linearity  
   (c) Generate synthetic data  
   (d) Perform clustering

   answer: b — Introduce non-linearity  
   explanation: ReLU introduces non-linearity so the network can model complex patterns.

7. **Which type of Generative AI model works by starting with random noise and gradually refining it into realistic images?** *[nipu bhai mcq 701]*  
   (a) Transformers  
   (b) GANs  
   (c) Diffusion Models  
   (d) Variational Autoencoders

   answer: c — Diffusion Models  
   explanation: Diffusion Models start with pure random noise and gradually clean it step-by-step to build realistic images.

8. **What is perceptron?** *[nipu bhai mcq 703]*  
   (a) a single layer feed-forward neural network with pre-processing  
   (b) an auto-associative neural network  
   (c) a double layer auto-associative neural network  
   (d) a neural network that contains feedback

   answer: a — a single layer feed-forward neural network with pre-processing  
   explanation: The perceptron is a single layer feed-forward neural network. It is not an auto-associative network because it has no feedback and is not a multiple layer neural network because the pre-processing stage is not made of neurons.

9. **AI systems that use neuron structures to, recognize patterns in data, is** *[nipu bhai mcq 755]*  
   (a) neural network  
   (b) fuzzy logic  
   (c) intelligent agent  
   (d) genetic algorithms

   answer: a — neural network  
   explanation: A neural network is the AI technique that mimics the structure of neurons: layers of simple units whose connection weights are trained, which makes it good at recognising patterns in data.

10. **AI systems that use approximate reasoning to process ambiguous data, is** *[nipu bhai mcq 755]*  
   (a) neural network  
   (b) fuzzy logic  
   (c) intelligent agent  
   (d) genetic algorithms

   answer: b — fuzzy logic  
   explanation: Fuzzy logic handles vague or ambiguous information by allowing degrees of truth between 0 and 1, instead of a plain yes or no, so it can reason approximately — as in “the water is fairly hot”.

## Expert Systems & Knowledge Representation (7)

1. **Procedural Domain Knowledge in a rule-based system is classified in the form of ____.** *[nipu bhai mcq 691], [nipu bhai mcq 698]*  
   (a) Control Rules  
   (b) Production Rules  
   (c) Meta Rules  
   (d) None of the above

   answer: b — Production Rules  
   explanation: Production rules represent procedural knowledge in the form of IF-THEN conditions used for decision-making.

2. **What does the Bayesian network provide?** *[nipu bhai mcq 702]*  
   (a) Partial description of the domain  
   (b) Complete description of the problem  
   (c) Complete description of the domain  
   (d) None of the mentioned

   answer: c — Complete description of the domain  
   explanation: A Bayesian network provides a complete description of the domain.

3. **What does the bayesian network provides?** *[nipu bhai mcq 703]*  
   (a) Complete description of the domain  
   (b) Partial description of the domain  
   (c) Complete description of the problem  
   (d) None of the mentioned

   answer: a — Complete description of the domain  
   explanation: A Bayesian network provides a complete description of the domain.

4. **How the bayesian network can be used to answer any query?** *[nipu bhai mcq 703]*  
   (a) Full distribution  
   (b) Joint distribution  
   (c) Partial distribution  
   (d) All of the mentioned

   answer: b — Joint distribution  
   explanation: If a bayesian network is a representation of the joint distribution, then it can solve any query, by summing all the relevant joint entries.

5. **What is the form of Fuzzy logic?** *[nipu bhai mcq 703]*  
   (a) Two-valued logic  
   (b) Crisp set logic  
   (c) Many-valued logic  
   (d) Binary set logic

   answer: c — Many-valued logic  
   explanation: With fuzzy logic set membership is defined by certain value. Hence it could have many values to be in the set.

6. **The room temperature is hot. Here the hot (use of linguistic variable is used) can be represented by _______** *[nipu bhai mcq 703]*  
   (a) Fuzzy Set  
   (b) Crisp Set  
   (c) Fuzzy & Crisp Set  
   (d) None of the mentioned

   answer: a — Fuzzy Set  
   explanation: Fuzzy logic deals with linguistic variables.

7. **Fuzzy Set theory defines fuzzy operators. Choose the fuzzy operators from the following.** *[nipu bhai mcq 703]*  
   (a) AND  
   (b) OR  
   (c) NOT  
   (d) All of the mentioned

   answer: d — All of the mentioned  
   explanation: The AND, OR, and NOT operators of Boolean logic exist in fuzzy logic, usually defined as the minimum, maximum, and complement;

## Search & Problem Solving (6)

1. **Blind Search is used for which of the mentioned situations?** *[nipu bhai mcq 689], [nipu bhai mcq 697]*  
   (a) Advanced Game Theory  
   (b) Real-life Simulation  
   (c) Small Search Space  
   (d) None of the above

   answer: c — Small Search Space  
   explanation: Blind search techniques do not use any domain-specific knowledge. Because of this limitation, they are practical only when the search space is small and manageable.

2. **____ is the informed search method.** *[nipu bhai mcq 690], [nipu bhai mcq 697]*  
   (a) Memory Bound Heuristic Search  
   (b) A\* Search  
   (c) Best First Search  
   (d) All of the above

   answer: d — All of the above  
   explanation: Informed search methods use heuristic information to guide the search process efficiently toward a goal.

3. **Which of the following are informed search methods?** *[nipu bhai mcq 692], [nipu bhai mcq 698]*  
   (a) Best First Search  
   (b) A\* Search  
   (c) Memory Bound Heuristic Search  
   (d) All of the above

   answer: d — All of the above  
   explanation: Informed search methods use heuristic information (domain knowledge) to guide the search efficiently. Best First Search selects nodes based on a heuristic. A\* uses both path cost and heuristic (f = g + h). Memory Bounded Heuristic Search (e.g., SMA\*) also relies on heuristics while limiting memory usage. Since all listed methods use heuristics, the correct answer is All of the above.

4. **In AI, which type of search algorithm is used when agents have opposing goals?** *[nipu bhai mcq 699]*  
   (a) Heuristic search  
   (b) Adversarial search  
   (c) Random search  
   (d) Depth-first search

   answer: b — Adversarial search  
   explanation: Adversarial search, such as Minimax, is used in games where agents compete against each other.

5. **Which search is equal to minimax search but eliminates the branches that can’t influence the final decision?** *[nipu bhai mcq 702]*  
   (a) Depth-first search  
   (b) Breadth-first search  
   (c) Alpha-beta pruning  
   (d) None of the mentioned

   answer: c — Alpha-beta pruning  
   explanation: The alpha-beta search computes the same optimal moves as minimax, but eliminates the branches that can’t influence the final decision.

6. **Which value is assigned to alpha and beta in the alpha-beta pruning?** *[nipu bhai mcq 703]*  
   (a) Alpha = max  
   (b) Beta = min  
   (c) Beta = max  
   (d) Both Alpha = max & Beta = min

   answer: d — Both Alpha = max & Beta = min  
   explanation: Alpha and beta are the values of the best choice we have found so far at any choice point along the path for MAX and MIN.
