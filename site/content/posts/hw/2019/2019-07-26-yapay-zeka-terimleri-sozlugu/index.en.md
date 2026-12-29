---
draft: false
toc: true
layout: post
slug: "artificial-intelligence-glossary-of-terms"
title: "Artificial Intelligence Glossary of Terms"
description: "A comprehensive glossary of fundamental and modern AI terms, from machine learning and LLMs to AI agents, reasoning models, MCP, and AI safety."
date: 2019-07-26T23:00:00+03:00
lastmod: 2026-12-20T09:30:00+03:00
categories: ["blog"]
tags: ["ai", "dictionary", "artificial-intelligence", "ai-terms"]
authors: ["Omer"]
---

Artificial intelligence is no longer limited to the idea of robots interacting with humans. Today, AI technologies are used in search engines, recommendation systems, smartphones, image and video generation, translation tools, autonomous vehicles, healthcare, and software development. Moreover, AI no longer simply answers questions; by using tools, it can also complete multi-step tasks on our behalf.

As AI evolves rapidly, new concepts and terminology appear constantly. This glossary aims to provide simple and concise explanations for the most common artificial intelligence terms. To make related concepts easier to explore together, the terms are grouped by topic and arranged alphabetically within each section.

> This glossary was originally published in 2019 and was revised in December 2026 to cover modern developments such as AI agents, reasoning models, safety, and infrastructure.

* * *

## Core Concepts

- **Algorithm:** A set of instructions or rules designed to solve a problem or complete a task.
- **Artificial general intelligence (AGI):** Artificial intelligence capable of understanding, learning, and performing nearly any intellectual task at a human level or beyond. There is no universally agreed definition of AGI; although some companies claim to be getting closer, the broad consensus is that AGI has not yet been achieved.
- **Artificial intelligence (AI):** A broad field of computer science focused on creating systems capable of performing tasks that normally require human intelligence, such as reasoning, language understanding, pattern recognition, decision making, and problem solving. The term was first coined at the Dartmouth Workshop in 1956.
- **Artificial narrow intelligence (ANI):** Also known as **weak AI**. AI systems specialized for specific tasks such as translation, image recognition, recommendation systems, or playing games.
- **Artificial superintelligence (ASI):** A theoretical form of intelligence that surpasses human intelligence in nearly every field. ASI remains speculative.
- **Cognitive computing:** Systems designed to simulate aspects of human reasoning and decision making. Mostly a marketing term popularized around IBM Watson in the 2010s.
- **Heuristic:** A practical problem-solving approach designed to produce sufficiently good solutions efficiently, even if it does not guarantee an optimal result.
- **Limited memory AI:** AI systems capable of temporarily using historical information to make decisions. Most modern AI systems fall into this group.
- **Model:** A mathematical system trained on data to make predictions or generate outputs.
- **Reactive machines:** Basic AI systems that react to current inputs without storing memories or learning from past experiences. IBM's chess computer Deep Blue is a classic example.
- **Robotic process automation (RPA):** Software automation that performs repetitive digital tasks, such as filling out forms or transferring data, according to predefined rules. Traditional RPA does not require AI, though it is increasingly converging with AI agents.
- **Robotics:** The field involving the design, construction, and operation of robots.
- **Turing test:** A test proposed by Alan Turing in 1950 (originally called the "imitation game") to evaluate whether a machine can imitate human conversation convincingly enough to fool humans. Because modern large language models can largely pass this test, whether it remains a sufficient measure of intelligence is widely debated.

* * *

## Data

- **Big data:** Extremely large and complex datasets that require advanced tools and techniques to process and analyze.
- **Data labeling / Annotation:** The process of adding correct answers or categories to raw data (images, text, audio). Essential for supervised learning and model evaluation.
- **Data mining:** The process of discovering useful patterns, relationships, and insights from large datasets.
- **Dataset:** A structured collection of data used for training, testing, or evaluating AI models.
- **Structured data:** Data organized into clearly defined formats such as tables and databases.
- **Synthetic data:** Artificially generated data used for training or testing AI systems. Synthetic data produced by other AI models is increasingly used when training large frontier models.
- **Unstructured data:** Data without a predefined format, such as audio, images, videos, free-form text, and social media posts.

* * *

## Machine Learning

- **Bayesian network:** A probabilistic graphical model representing variables and their conditional dependencies.
- **Classification:** A machine learning task where data is assigned to predefined categories—for example, deciding whether an email is spam.
- **Clustering:** A machine learning method that groups similar data points without predefined labels.
- **Few-shot learning:** A model's ability to perform a new task from just a handful of examples provided inside the prompt.
- **Genetic algorithm:** An optimization technique inspired by biological evolution and natural selection.
- **Gradient descent:** The foundational optimization method that reduces a model's error by updating its parameters in small steps in the direction of steepest error reduction.
- **Hyperparameter:** Settings chosen by humans before training begins—such as learning rate or number of layers—rather than learned by the model itself.
- **Inference:** The process of using a trained AI model to generate predictions or outputs from new data. Asking a chatbot a question runs inference.
- **Loss function:** A mathematical function measuring how far a model's predictions are from the correct answers, which training seeks to minimize.
- **Machine learning (ML):** A field of AI focused on algorithms that improve automatically through experience and data rather than explicit programming.
- **Overfitting:** A machine learning problem where a model memorizes training data too specifically and performs poorly on new, unseen data.
- **Parameters:** Internal numerical values (weights) learned by an AI model during training. Modern large language models can have billions or even trillions of parameters.
- **Pattern recognition:** The automated detection of patterns and regularities in data.
- **Regression:** A machine learning task aimed at predicting a continuous numerical value, such as price or temperature.
- **Reinforcement learning (RL):** A machine learning approach where agents learn by receiving rewards or penalties for actions. Today it also plays a central role in training reasoning models and AI agents.
- **Self-supervised learning:** A method in which a model generates training labels from the data itself—for example, large language models learning by predicting the next word in text. Most modern foundation models rely on this approach.
- **Supervised learning:** Machine learning using labeled datasets where correct outputs are already known.
- **Training:** The process of teaching an AI model using data. Large models typically undergo broad **pre-training** first, followed by **post-training** to shape helpful and safe behavior.
- **Transfer learning:** Reusing knowledge learned from one task to improve performance on another task.
- **Underfitting:** When a model is too simple to capture the underlying patterns in data, resulting in poor performance on both training and new data.
- **Unsupervised learning:** Machine learning using unlabeled data to identify hidden patterns or structures.
- **Zero-shot learning:** The ability of an AI model to perform tasks it was not explicitly trained for, without being shown examples beforehand.

* * *

## Neural Networks and Architectures

- **Artificial neural network (ANN):** A computing system inspired by biological neural networks that learns patterns from data.
- **Attention mechanism:** A method allowing a model to weigh how relevant different parts of an input are to one another as it processes them. It is the core building block of the Transformer architecture.
- **Backpropagation:** A neural network training method where prediction errors are propagated backward through the network to calculate each parameter's contribution to the error.
- **Convolutional neural network (CNN):** A neural network architecture commonly used for image recognition and visual processing tasks.
- **Deep learning:** A branch of machine learning based on multi-layer neural networks capable of learning complex patterns.
- **Diffusion model:** A type of generative AI model that creates images, video, or audio by starting from random noise and removing it step by step. Most modern image and video generators rely on this approach.
- **Embeddings:** Numerical vector representations of text, images, or other data that allow AI systems to capture semantic relationships.
- **Generative adversarial network (GAN):** A neural network architecture consisting of competing generator and discriminator models used for creating realistic synthetic data. Largely superseded by diffusion models for image generation.
- **Latent space:** An abstract mathematical space in which a model represents data in a compressed, meaningful form, placing similar concepts close together.
- **Long short-term memory (LSTM):** A type of recurrent neural network designed to better retain information across long sequences; widely used in speech recognition and translation before Transformers.
- **Mixture of experts (MoE):** An architecture in which a model contains many specialized sub-networks ("experts") and activates only a few of them for each input, allowing very large models to run at lower computational cost.
- **Recurrent neural network (RNN):** A neural network architecture designed for sequential data—such as text, audio, or time-series information—by passing state from previous steps to the next.
- **Transformer:** A neural network architecture based on the attention mechanism, introduced by Google researchers in the 2017 paper "Attention Is All You Need," which became the foundation of modern large language models.

* * *

## Language Models and Generative AI

- **Chain of thought (CoT):** Having a model write out intermediate reasoning steps before arriving at a final answer. Originally discovered as a prompting technique, it is now built natively into reasoning models.
- **Chatbot:** Software designed to simulate human conversation using text or voice interaction. Powered by large language models, modern chatbots have grown far more capable and are widely referred to as "AI assistants."
- **Context engineering:** Going beyond prompt engineering to supply a model with the right documents, tools, conversation history, and memory—in the right amount and order—needed to solve a task. Crucial for reliable AI agents.
- **Context window:** The maximum number of tokens a language model can "see" and consider at once. Some modern models support context windows of hundreds of thousands or millions of tokens.
- **Distillation:** Transferring capabilities from a large, powerful "teacher" model into a smaller, faster "student" model.
- **Fine-tuning:** Adapting a pre-trained AI model through additional training so it performs better on a specialized task or dataset.
- **Foundation model:** Large AI models trained on broad datasets that can be adapted to many downstream tasks.
- **Generative AI:** AI systems capable of generating new content such as text, images, audio, video, or code.
- **Grounding:** Anchoring a model's responses in verifiable sources such as search results, documents, or databases.
- **Hallucination:** Incorrect or fabricated information confidently produced by an AI model—such as nonexistent citations or inaccurate statistics.
- **Large language model (LLM):** A deep learning model trained on massive amounts of text data to understand and generate human-like language. Assistants such as ChatGPT, Gemini, and Claude are powered by LLMs.
- **LoRA (Low-rank adaptation):** A popular, cost-effective fine-tuning technique that trains small auxiliary adapter matrices instead of updating the entire model.
- **Machine translation:** AI-powered translation of text or speech between languages.
- **Multimodal AI:** AI systems capable of processing and generating multiple types of input and output—such as text, images, audio, and video—together.
- **Open-weight model:** A model whose trained parameters (weights) are publicly released so anyone can download and run it on their own hardware (examples include Llama, Gemma, Mistral, Qwen, and DeepSeek). Unless training data and code are also released, it is distinct from fully "open-source" AI.
- **Prompt:** Instructions or input given to an AI model.
- **Prompt engineering:** The practice of designing prompts to achieve better AI outputs.
- **Quantization:** Representing model parameters with lower-precision numbers (for example, 4-bit instead of 16-bit) to shrink memory usage and speed up inference, enabling large models to run on personal computers.
- **Reasoning model:** An AI model trained to solve problems by "thinking" step by step before answering. Significantly stronger than standard models on mathematics, programming, and scientific tasks; popularized following OpenAI's o1 release in late 2024.
- **Reinforcement learning from human feedback (RLHF):** A training method that uses human preferences—collected by comparing and rating model responses—to make models more helpful and safe. Played a key role in the success of ChatGPT.
- **Retrieval-augmented generation (RAG):** Having a model fetch relevant information from external sources—such as documents, databases, or the web—before generating an answer, reducing hallucinations and providing up-to-date facts.
- **Small language model (SLM):** A compact language model small enough to run directly on phones, laptops, or modest servers, optimized for efficiency and specific tasks.
- **System prompt:** Instructions provided before user messages—typically hidden from the end user—that define a model's persona, rules, and boundaries.
- **Temperature:** A setting controlling how random or creative a model's outputs are; lower values yield more deterministic answers, while higher values produce greater variety.
- **Test-time compute / Inference-time compute:** Improving model accuracy by allocating extra thinking time and computation while generating an answer—the core principle behind reasoning models.
- **Token:** A unit of text processed by language models. Tokens may represent words, subwords, or individual characters, and AI APIs are commonly billed per token.
- **Vector database:** A database optimized for storing embeddings and rapidly finding semantically similar items; a common building block of RAG pipelines.
- **Vision-language model (VLM):** A model capable of understanding images and text together, used for tasks such as describing photographs or interpreting charts.

* * *

## Perception and Language Processing

- **Computer vision:** A field of AI that enables machines to interpret and analyze images and videos.
- **Image recognition:** The ability of AI systems to identify objects, people, scenes, or patterns within images.
- **Natural language processing (NLP):** A field of AI focused on enabling computers to understand, interpret, and generate human language.
- **Optical character recognition (OCR):** Technology that converts printed or handwritten text from images into machine-readable text.
- **Speech recognition and synthesis (ASR / Text-to-speech):** Technologies that convert spoken audio into text (ASR) and text into natural human speech (TTS). Modern voice assistants increasingly replace separate pipelines with native multimodal models that listen and respond directly in audio.

* * *

## AI Agents

- **A2A (Agent2Agent protocol):** An open protocol announced by Google in 2025 designed to let AI agents built by different vendors communicate and collaborate with one another.
- **Agentic AI:** The broader paradigm of AI systems that can set sub-goals, plan, invoke tools, evaluate outcomes, and complete multi-step workflows with limited human supervision.
- **AI agent:** An AI program that autonomously plans steps, uses tools, observes results, and adapts its strategy to achieve a goal—such as debugging a codebase, researching a topic and compiling a report, or planning an itinerary.
- **Computer use:** The capability of an AI agent to view screenshots and operate mouse and keyboard inputs to interact with desktop software and websites much like a human user.
- **Human-in-the-loop (HITL):** A design pattern requiring explicit human approval before an AI system executes high-stakes actions such as transferring funds or deleting data.
- **MCP (Model Context Protocol):** An open standard introduced by Anthropic in late 2024 that provides a uniform way for AI models to connect to files, databases, applications, and external services. Often called "USB-C for AI," it is backed by major providers and governed under the Linux Foundation.
- **Multi-agent system:** An architecture in which multiple specialized AI agents work together—often coordinated by an "orchestrator" agent—to tackle complex tasks.
- **Tool use / Function calling:** Allowing a language model to go beyond generating text by invoking external capabilities such as web search, code execution, calculators, or APIs.
- **Vibe coding:** A software development approach where the programmer describes what they want in natural language and delegates most code writing to AI rather than typing code line by line. Coined by Andrej Karpathy in 2025, the term quickly entered everyday developer vocabulary.

* * *

## Physical World and Robotics AI

- **Physical AI / Embodied AI:** AI systems—such as robots, autonomous vehicles, and drones—that perceive and act directly in the physical world.
- **Vision-language-action model (VLA):** A class of models that translates camera images and natural-language instructions directly into robot movements, forming the backbone of robots that can follow commands like "put the red cup on the table into the sink."
- **World model:** An AI system that builds an internal model of how an environment works—physical laws and cause-and-effect relationships—allowing it to simulate outcomes before acting. Increasingly important in robotics, autonomous driving, and interactive video generation.

* * *

## Safety, Ethics, and Regulation

- **Alignment:** Research and engineering practices aimed at ensuring AI systems behave according to human intentions, values, and safety expectations.
- **Bias:** Systematic unfairness or skewed outputs produced by an AI system due to imbalances or prejudices in its training data.
- **Deepfake:** AI-generated synthetic media that convincingly imitates a real person's face, voice, or movements in images, video, or audio.
- **EU AI Act:** The European Union's landmark risk-based regulation for artificial intelligence—the world's first comprehensive AI law—which entered into force in 2024 with obligations phasing in over subsequent years.
- **Evaluation / Benchmark:** Standardized tests used to measure and compare AI models on specific skills. As models improve rapidly, benchmarks frequently "saturate" and must be replaced with harder evaluations.
- **Explainable AI (XAI):** Techniques and methods that make AI system decisions easier for humans to understand and audit.
- **Guardrails:** Automated filters, policies, and runtime checks placed around an AI system to prevent harmful, inaccurate, or unauthorized outputs and actions.
- **Jailbreak:** Attempting to bypass an AI model's safety rules and restrictions using specially crafted prompts.
- **Prompt injection:** An attack in which hidden instructions embedded inside a webpage, email, or document trick an AI model or agent into performing unintended actions—one of the most serious security risks for tool-using agents.
- **Red teaming:** Systematically testing an AI system before deployment by simulating adversarial attacks to uncover vulnerabilities and harmful behaviors.
- **Watermarking:** Embedding imperceptible signals into AI-generated content that software can later detect. Google's SynthID and the C2PA provenance standard are notable examples.

* * *

## Hardware and Infrastructure

- **Edge AI / On-device AI:** Running AI models directly on phones, laptops, or smart glasses rather than sending data to cloud servers, offering lower latency and stronger privacy.
- **GPU (Graphics processing unit):** A processor originally designed for rendering graphics whose massive parallel-computing capability made it the primary workhorse for training and running AI models.
- **NPU (Neural processing unit):** A specialized low-power processor built into smartphones and personal computers to accelerate on-device AI workloads.
- **Scaling laws:** Empirical observations showing that model performance improves predictably as model size, dataset size, and training compute increase. Recently, scaling has expanded beyond pre-training to inference as well (test-time compute).
- **TPU (Tensor processing unit):** Custom accelerator chips designed by Google specifically for machine learning workloads.

* * *

## Notes

- Some concepts in AI evolve rapidly, so definitions may shift over time.
- Many modern AI applications combine multiple technologies at once, including transformers, multimodal processing, embeddings, retrieval systems, and tool use.
- The rise of generative AI and large language models significantly expanded public adoption of AI following the release of ChatGPT in late 2022.
- Since 2024, momentum has shifted from chatbots that merely answer questions toward reasoning models that think step by step and AI agents capable of taking actions on a user's behalf.
