---
title: "代数几何 I：习题单 2"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-ex-02
category: mathematics/algebraic-geometry/scholze-ag1
order: 31
---

# 习题单 2（2016-11-03 交）

称一个（非空）偏序集 $(I,\leq)$ 是滤过的（分别为余滤过的），如果对任意两个元素 $i,j\in I$，都存在元素 $k\in I$，使得 $i\leq k$ 且 $j\leq k$（分别为 $k\leq i$ 且 $k\leq j$）。

**习题 1（4 分）**：令 $\varphi:A\to B$ 是环同态。假设 $B$ 中每个元素 $b\in B$ 都可以写成 $b=\varphi(a)u$，其中 $a\in A$ 且 $u\in B^{\times}$。证明诱导出的态射

$$
\operatorname{Spec}(B)\xrightarrow{\ \varphi\ }\operatorname{Spec}(A)
$$

是一个拓扑嵌入，即 $\operatorname{Spec}(B)$ 与其像 $\varphi(\operatorname{Spec}(B))$（赋予子空间拓扑）同胚。

**习题 2（4 分）**：

1. 令 $f:X\to Y$ 是拓扑空间的一个映射。假设 $X,Y$ 都是不可约的，分别具有泛点 $\xi\in X$ 和 $\eta\in Y$，并且 $Y$ 是 $T_0$ 的。证明 $f(X)$ 在 $Y$ 中稠密，当且仅当 $f(\xi)=\eta$。
2. 令 $X_i$（$i\in I$）是谱空间的一个逆系统，其中 $I$ 是余滤过的，并且对 $I$ 中每个 $i\leq j$，给定的映射 $f_{i,j}:X_i\to X_j$ 都是拟紧的，即对每个拟紧开集 $U\subseteq X_j$，其原像

   $$
   f_{i,j}^{-1}(U)
   $$

   仍然是拟紧的。证明逆极限

   $$
   X:=\varprojlim_I X_i=\bigl\{(x_i)_{i\in I}\in\prod_{i\in I}X_i\mid f_{i,j}(x_i)=x_j\text{ 对所有 }i\leq j\bigr\}
   $$

   赋予逆极限拓扑后仍然是谱空间，并且每个投影 $X\to X_i$ 都是拟紧的。

**习题 3（4 分）**：

1. 证明每个有限不可约拓扑空间都具有一个泛点。推出有限 $T_0$-空间是谱空间。
2. 将 $\operatorname{Spec}(\mathbb{Z})$ 表示为有限 $T_0$-空间的一个逆极限。

**习题 4（4 分）**：令 $I$ 是一个滤过偏序集。证明，对每个阿贝尔群短正合序列的归纳系统

$$
0\longrightarrow A_i\xrightarrow{\alpha_i}B_i\xrightarrow{\beta_i}C_i\longrightarrow0，
$$

其余极限序列

$$
0\longrightarrow\varinjlim_I A_i\longrightarrow\varinjlim_I B_i\longrightarrow\varinjlim_I C_i\longrightarrow0
$$

仍然是正合的。

