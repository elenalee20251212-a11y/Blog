---
title: "代数几何 II：习题 7"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-ex-07
category: mathematics/algebraic-geometry/scholze-ag2
order: 30
---

# 习题 7

**题目 1（4 分）**：设 $S$ 是一个概形。证明存在正合列
$$
0\longrightarrow\Omega^1_{\mathbb P^n_S/S}\longrightarrow\bigoplus_{i=0}^nO_{\mathbb P^n_S/S}(-1)\xrightarrow{(x_0,\ldots,x_n)}\mathcal O_{\mathbb P^n_S/S}\longrightarrow0，
$$
其中 $x_0,\ldots,x_n\in H^0(X,\mathcal O_{\mathbb P^n_S/S}(1))\simeq\operatorname{Hom}(\mathcal O_{\mathbb P^n_S/S}(-1),\mathcal O_{\mathbb P^n_S/S})$ 是典范截面。

**提示**：可以尝试通过粘合构造这个序列，或者使用习题单 4 的习题 4（可能还需要回忆代数几何 I 习题单 12 的习题 1）。无论采用哪种方法，都可以归约到 $S=\operatorname{Spec}(\mathbb Z)$。

**题目 2（4 分）**：

1. 设 $A$ 是一个环。证明 $A$-模范畴有足够多的内射对象。
2. 设 $(X,\mathcal O_X)$ 是一个带环空间。证明 $\mathcal O_X$-模范畴有足够多的内射对象。

**题目 3（4 分）**：设 $(X,\mathcal O_X)$ 是一个带环空间，$V\subseteq X$ 是开子集，置 $\mathcal O_V:=\mathcal O_X|_V$。令
$$
j:(V,\mathcal O_V)\longrightarrow(X,\mathcal O_X)
$$
是带环空间的典范映射。

1. 设 $F$ 是一个 $\mathcal O_V$-模，并令 $j_!F$ 为下述预层的层化：
   $$
   U\subseteq X\longmapsto
   \begin{cases}
   F(U),&U\subseteq V,\\
   0,&\text{否则}。
   \end{cases}
   $$
   证明函子 $j_!$ 从 $\mathcal O_V$-模范畴到 $\mathcal O_X$-模范畴是限制函子 $j^*$ 的左伴随。
2. 设 $F$ 是一个内射 $\mathcal O_X$-模。证明限制 $F|_V$ 是一个内射 $\mathcal O_V$-模。

**题目 4（4 分）**：设 $X$ 是拓扑空间，$F$ 是 $X$ 上的阿贝尔群层。设 $T$ 是一个 $F$-扭子，并令相应的扩张为
$$
0\longrightarrow F\longrightarrow\widetilde T\longrightarrow\mathbb Z\longrightarrow0，
$$
它按照讲义中对概形上的 $\mathcal O_X$-模所作的类似构造得到。置
$$
\Phi(T):=\delta_{\widetilde T}(1)，
$$
其中 $\delta_{\widetilde T}:\mathbb Z(X)\to H^1(X,F)$ 是连接映射（这里的 $\delta$-函子 $H^i(X,-)$ 是讲义中使用内射分解构造的）。

1. 证明把 $T$ 送到 $\Phi(T)$ 定义了一个双射
   $$
   \{F\text{-扭子}\}/\text{同构}\xrightarrow{\sim}H^1(X,F)。
   $$
2. 对两个 $F$-扭子 $T,T'$，自然地构造一个 $F$-扭子 $T''$，使
   $$
   \Phi(T'')=\Phi(T)+\Phi(T')。
   $$

**提示**：为了证明第 1 部分的满射性，取短正合列
$$
0\longrightarrow F\longrightarrow I\longrightarrow Q\longrightarrow0，
$$
其中 $I$ 是内射层；对于给定的 $a\in H^1(X,F)$，利用它构造合适的扩张
$$
0\longrightarrow F\longrightarrow\widetilde T\longrightarrow\mathbb Z\longrightarrow0。
$$

提交时间：2017 年 6 月 12 日（星期一）。
