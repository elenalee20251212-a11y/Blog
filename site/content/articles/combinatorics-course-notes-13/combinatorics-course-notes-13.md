---
title: 第 13 讲：图论预备与 Sperner 定理的下影方法
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 13
---

# 第 13 讲

## 13.1 图论预备

**定义 13.1（二部图）**：若图 $G=(V,E)$ 的顶点集 $V$ 可以划分为两个不交的集合 $A$ 和 $B$（即 $V=A\cup B$ 且 $A\cap B=\varnothing$），使得每条边都连接 $A$ 中的一个顶点与 $B$ 中的一个顶点，则称 $G$ 为二部图。形式地，对每条边 $\{u,v\}\in E$，都有 $u\in A$、$v\in B$（或反之）。我们通常将这样的图记为 $G=(A\cup B,E)$。

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large, row sep=small]
A & {} \\
{\tikz[baseline=-0.6ex]\node[circle,draw,fill=blue!20,inner sep=1.5pt]{$a_1$};} \arrow[dr, no head] & B \\
{} & {\tikz[baseline=-0.6ex]\node[circle,draw,fill=red!20,inner sep=1.5pt]{$b_1$};} \\
{\tikz[baseline=-0.6ex]\node[circle,draw,fill=blue!20,inner sep=1.5pt]{$a_2$};} \arrow[ur, no head] \arrow[dr, no head] & {} \\
{} & {\tikz[baseline=-0.6ex]\node[circle,draw,fill=red!20,inner sep=1.5pt]{$b_2$};} \\
{\tikz[baseline=-0.6ex]\node[circle,draw,fill=blue!20,inner sep=1.5pt]{$a_3$};} \arrow[ur, no head] & {}
\end{tikzcd}
```

二部图示例。

**定义 13.2（度）**：对顶点 $v\in V$，$v$ 的度记为 $\deg(v)$（有时也记作 $d_G(v)$），是与 $v$ 关联的边的条数。用邻域 $N(v)=\{u\in V:\{u,v\}\in E\}$ 表示时，有

$$
\deg(v)=|N(v)|.
$$

**定义 13.3（正则图）**：若图 $G=(V,E)$ 的每个顶点 $v\in V$ 都有相同的度 $k$，则称 $G$ 为 $k$-正则图。也就是说，对所有 $v\in V$，

$$
\deg(v)=k.
$$

**定义 13.4（集合的邻域）**：设 $G=(V,E)$ 是一个图，且 $X\subseteq V$ 是顶点集的一个子集。$X$ 的邻域记为 $N(X)$（有时也记作 $\Gamma(X)$），是 $G$ 中所有至少与 $X$ 中一个顶点相邻的顶点所成的集合。形式地，

$$
N(X):=\{v\in V:\exists u\in X\text{ 使得 }\{u,v\}\in E\}
=\bigcup_{u\in X}N(u).
$$

在二部图 $G=(A\cup B,E)$ 的语境下，若取 $X\subseteq A$，则 $X$ 的邻域完全落在另一部分中，即 $N(X)\subseteq B$。

![集合的邻域示意图](定义13.4-集合邻域示意.png)

图中只有 $X$ 与 $N(X)$ 之间存在边；$N(X)$ 中的每个顶点都至少与 $X$ 中的一个顶点相邻。

## 13.2 Sperner 定理：下影方法

**定理 13.5（Sperner，1928）**：$2^{[n]}$ 中达到极值的反链为 $\binom{[n]}{\lfloor n/2\rfloor}$ 和 $\binom{[n]}{\lceil n/2\rceil}$。对极值集合族 $\mathcal F$，有 $\mathcal F\subseteq\binom{[n]}{\lfloor n/2\rfloor}\cup\binom{[n]}{\lceil n/2\rceil}$。

为了给出 Sperner 定理的第二个证明，我们先介绍一个关于二部图的引理。

**引理 13.6（正则二部图的 Hall 型引理）**：设 $G=(A\cup B,E)$ 是连通二部图。假设对所有 $a\in A$、$b\in B$，都有 $\deg(a)\geqslant\deg(b)$。则

$$
|N(X)|\geqslant|X|\qquad\text{对所有 }X\subseteq A.
$$

此外，等号成立当且仅当 $X=A$（这意味着 $N(X)=B$）。在这种情形下，称 $G$ 为正则图。

我们在布尔格的两个相邻层之间构造二部图 $G_{k,k+1}$。

- **两部**：$A=\binom{[n]}{k}$，$B=\binom{[n]}{k+1}$。
- **边**：对 $S\in\binom{[n]}{k}$ 和 $T\in\binom{[n]}{k+1}$，若 $S\subseteq T$，则 $S\sim T$。

**定义 13.7**：设 $\mathcal F\subseteq\binom{[n]}{k}$。

- **下影（shadow）**：$\partial\mathcal F:=\{S\in\binom{[n]}{k-1}:\exists T\in\mathcal F,\ S\subset T\}$。（注：在二部图 $G_{k,k+1}$ 的语境下，$Y\subseteq\binom{[n]}{k+1}$ 的邻域就是它在第 $k$ 层的下影 $\partial Y$。）
- **上影（coshadow 或 upper shadow）**：$\nabla\mathcal F:=\{T\in\binom{[n]}{k+1}:\exists S\in\mathcal F,\ S\subset T\}$。

*Sperner 定理的第二个证明（下影移位法）*。设 $\mathcal F$ 是 $2^{[n]}$ 中规模最大的反链。按集合大小将 $\mathcal F$ 分层：

$$
\mathcal F^m:=\{A\in\mathcal F:|A|=m\},\qquad \mathcal F=\bigcup_m\mathcal F^m.
$$

**策略**：我们希望在不减小集合族大小的前提下，将 $\mathcal F$ 中的集合向中间层 $\binom{[n]}{\lfloor n/2\rfloor}$“推移”。设 $m$ 是使 $\mathcal F^m\neq\varnothing$ 的最大整数。

- **情形 1**：$m>\lfloor n/2\rfloor$。考虑集合族 $\mathcal F':=(\mathcal F\setminus\mathcal F^m)\cup\partial\mathcal F^m$。由于 $\mathcal F$ 是反链，$\mathcal F^m$ 不含较低层中的任何集合，并且 $\partial\mathcal F^m$ 与 $\mathcal F^{m-1}$ 不交。

  我们比较二部图 $G_{m-1,m}$ 中的度：

  - 上部（$\binom{[n]}{m}$）顶点的度为 $m$。
  - 下部（$\binom{[n]}{m-1}$）顶点的度为 $n-(m-1)=n-m+1$。

  由于 $m>n/2$，有 $m\geqslant n-m+1$。由 Hall 型引理，$|\partial\mathcal F^m|\geqslant|\mathcal F^m|$。

  **严格性的分析**：

  - 若 $m>(n+1)/2$（即严格高于中间层），则 $m>n-m+1$。由该引理可得严格扩张：

    $$
    |\partial\mathcal F^m|>|\mathcal F^m|.
    $$

    这会使 $|\mathcal F'|>|\mathcal F|$，与 $\mathcal F$ 是规模最大的反链这一假设矛盾。因此，对所有这样的 $m$，$\mathcal F^m$ 都必须为空。

  - 若 $n$ 为奇数且 $m=(n+1)/2$，则 $m=n-m+1$。此时 $|\partial\mathcal F^m|\geqslant|\mathcal F^m|$。将集合从上中间层移到下中间层会保持集合族大小（或使其增大），从而仍得到极值集合族。

  **结论**：规模最大的反链中的元素只能位于中间层（或两个中间层）。

- **情形 2**：$m<\lceil n/2\rceil$。考虑可能的最小集合大小。我们可以利用上影，将集合向上推至 $\lceil n/2\rceil$ 层：

  $$
  |\nabla\mathcal F^m|\geqslant|\mathcal F^m|.
  $$

因此，

$$
|\mathcal F|\leqslant\binom{n}{\lfloor n/2\rfloor}.
\qquad\square
$$

# 第 13 讲

## 13.3 LYM 不等式

**定理 13.8（LYM 不等式；Lubell，1966；Yamamoto，1954；Meshalkin，1963）**：设 $\mathcal F\subseteq2^{[n]}$ 是一个反链。则

$$
\sum_{A\in\mathcal F}\frac{1}{\binom{n}{|A|}}\leqslant1.
$$

此外，等号成立当且仅当对某个 $k$，有 $\mathcal F=\binom{[n]}{k}$。

*Sperner 定理的第三个证明（利用 LYM 不等式）*。考虑这样的有序对 $(A,\mathcal C)$：$A\in\mathcal F$，且 $\mathcal C$ 是 $2^{[n]}$ 中一条包含 $A$ 的极大链。我们用两种方式计数这类有序对。

1. **对集合求和**：固定 $A\in\mathcal F$，经过 $A$ 的极大链条数为 $|A|!(n-|A|)!$。因此

   $$
   \#\text{pairs}=\sum_{A\in\mathcal F}|A|!(n-|A|)!.
   $$

2. **对链求和**：由于 $\mathcal F$ 是反链，每条极大链 $\mathcal C$ 与 $\mathcal F$ 至多相交一次。总共有 $n!$ 条极大链。因此

   $$
   \#\text{pairs}\leqslant n!\cdot1=n!.
   $$

合并以上计数：

$$
\begin{aligned}
\sum_{A\in\mathcal F}|A|!(n-|A|)!&\leqslant n!
\;\Longrightarrow\;
\sum_{A\in\mathcal F}\frac{|A|!(n-|A|)!}{n!}&\leqslant1
\;\Longrightarrow\;
\sum_{A\in\mathcal F}\frac{1}{\binom{n}{|A|}}\leqslant1.
\end{aligned}
$$

**推出 Sperner 界**：由于 $\binom{n}{|A|}\leqslant\binom{n}{\lfloor n/2\rfloor}$，有 $\dfrac{1}{\binom{n}{|A|}}\geqslant\dfrac{1}{\binom{n}{\lfloor n/2\rfloor}}$。于是

$$
\begin{aligned}
\frac{|\mathcal F|}{\binom{n}{\lfloor n/2\rfloor}}
&=\sum_{A\in\mathcal F}\frac{1}{\binom{n}{\lfloor n/2\rfloor}}\\
&\leqslant\sum_{A\in\mathcal F}\frac{1}{\binom{n}{|A|}}\leqslant1.
\end{aligned}
$$

因此 $|\mathcal F|\leqslant\binom{n}{\lfloor n/2\rfloor}$。$\square$

## 13.4 推广与变体

**定理 13.9（Bollobás，1973）**：设 $\mathcal F\subseteq\binom{[n]}{\leqslant n/2}$ 是一个相交族。则

$$
\sum_{A\in\mathcal F}\frac{1}{\binom{n-1}{|A|-1}}\leqslant1.
$$

**注 13.10**：该定理可用 Katona’s Cycle Method 证明。它为由不同大小的集合构成的集合族给出了 Erdős–Ko–Rado 定理的一个界。

*证明*：我们使用 Katona’s Cycle Method 的一个变体。令 $S_n$ 为原文所称 cyclic permutations of $[n]$ 的集合，即将 $[n]$ 的元素按圆周排列并将旋转视为同一对象，其大小为 $|S_n|=(n-1)!$。固定一个元素 $x\in[n]$（例如 $x=1$）。对每个集合 $A\in\mathcal F$，在该对象组成的集合上定义事件 $E_A$：

$$
E_A:=\{\pi\in S_n:A\text{ 在 }\pi\text{ 中作为一个以 }x\text{ 结尾的区间出现}\}.
$$

这里，“以 $x$ 结尾”是指沿循环的顺时针方向，$x$ 是连续区段 $A$ 的最后一个元素。

**第 1 步：计算 $E_A$ 的概率。** 为构造一个属于 $E_A$ 的排列：

- 元素 $x$ 固定在一个特定位置（相对于该循环而言）。
- $A$ 中其余 $|A|-1$ 个元素必须紧邻在 $x$ 之前；它们有 $(|A|-1)!$ 种排列方式。
- 其余 $n-|A|$ 个元素占据循环中的剩余位置；它们有 $(n-|A|)!$ 种排列方式。

因此，这类排列的个数为

$$
|E_A|=(|A|-1)!(n-|A|)!.
$$

该事件的概率（或密度）为

$$
P(E_A)=\frac{|E_A|}{(n-1)!}
=\frac{(|A|-1)!(n-|A|)!}{(n-1)!}
=\frac{1}{\binom{n-1}{|A|-1}}.
$$

**第 2 步：证明事件 $E_A$ 两两不交。** 假设对不同的 $A,B\in\mathcal F$，存在排列 $\pi\in E_A\cap E_B$。

- 由于 $\pi\in E_A$，$A$ 是一个以 $x$ 结尾的区间。
- 由于 $\pi\in E_B$，$B$ 是一个以 $x$ 结尾的区间。

在直线（或圆周）上，以同一点结尾的两个区间必定包含于彼此之一。因此 $A\subseteq B$ 或 $B\subseteq A$。然而，$\mathcal F$ 是反链，所以没有一个集合包含于另一个集合。这意味着 $A=B$。因此，对不同的 $A,B$，事件 $E_A$ 与 $E_B$ 不交。

**第 3 步：对概率求和。** 由于这些事件两两不交，它们的并的概率等于各事件概率之和。其并的概率至多为 $1$：

$$
P\left(\bigcup_{A\in\mathcal F}E_A\right)
=\sum_{A\in\mathcal F}P(E_A)
=\sum_{A\in\mathcal F}\frac{1}{\binom{n-1}{|A|-1}}\leqslant1.
$$

$\square$

设 $w:\{0,1,\ldots,n\}\to\mathbb R_{\geqslant0}$ 是一个权函数。定义集合族 $\mathcal F$ 的权为

$$
w(\mathcal F):=\sum_{A\in\mathcal F}w(|A|).
$$

**定理 13.11（Katona）**：若 $\mathcal F\subseteq2^{[n]}$ 是一个反链，则

$$
w(\mathcal F)\leqslant\max_{0\leqslant k\leqslant n}\binom{n}{k}w(k).
$$

*证明*：利用 LYM 不等式：

$$
w(\mathcal F)
=\sum_{A\in\mathcal F}w(|A|)
=\sum_{A\in\mathcal F}\frac{w(|A|)}{\binom{n}{|A|}}\binom{n}{|A|}
\leqslant\max_k\left(w(k)\binom{n}{k}\right)
\sum_{A\in\mathcal F}\frac{1}{\binom{n}{|A|}}
\leqslant C\cdot1.
\qquad\square
$$

## 13.5 禁止出现指定子偏序集的问题（Forbidden Poset Problems）

**定义 13.12**：设 $P$ 和 $Q$ 是偏序集。若存在一个单射 $f:P\to Q$，使得 $a\leqslant_P b\Longrightarrow f(a)\leqslant_Q f(b)$，则称 $P$ 是 $Q$ 的子偏序集，记作 $P\subseteq Q$。若 $a\leqslant_P b\Longleftrightarrow f(a)\leqslant_Q f(b)$，则称 $P$ 是 $Q$ 的诱导子偏序集。

**定义 13.13**：令 $\mathrm{La}(n,P)$ 表示满足下述条件的集合族 $\mathcal F\subseteq2^{[n]}$ 的最大基数：$\mathcal F$ 是 $P$-free 的（即 $\mathcal F$ 不含 $P$ 作为子偏序集）。

**例 13.14**：Sperner 定理可以改写为

$$
\mathrm{La}(n,\mathrm{Chain}_2)=\binom{n}{\lfloor n/2\rfloor},
$$

其中 $\mathrm{Chain}_2$ 是一条长度为 $2$（含两个元素）的链。

# 第 13 讲

## 13.6 Hoffman’s Bound

**定理 13.15（Hoffman’s bound）**：设 $G$ 是一个有 $n$ 个顶点的 $k$-正则图。设 $\lambda_1\geqslant\lambda_2\geqslant\cdots\geqslant\lambda_n$ 是邻接矩阵 $A$ 的特征值。则独立数 $\alpha(G)$ 满足

$$
\alpha(G)\leqslant\frac{n}{1-\dfrac{\lambda_1}{\lambda_n}}=\frac{n}{1-\dfrac{k}{\lambda_n}}.
$$

*证明*：由 Perron–Frobenius 定理，由于 $G$ 是 $k$-正则图，$\lambda_1=k$，对应的特征向量为 $\mathbf{1}=[1,1,\ldots,1]^T$。

考虑矩阵 $M=A-\dfrac{k-\lambda_n}{n}J$，其中 $J$ 是全 $1$ 矩阵。$A$ 的最小特征值是 $\lambda_n$。$J$ 的特征值为 $n$（单重）和 $0$（重数为 $n-1$）。

令 $E=A-\dfrac{k-\lambda_n}{n}J-\lambda_n I$。可以证明 $E$ 是半正定的。考虑一个大小为 $\alpha$ 的独立集 $S$。令 $\mathbf{x}$ 为 $S$ 的示性向量。由于 $S$ 是独立集，$\mathbf{x}^TA\mathbf{x}=0$。

利用相关矩阵在 $\mathbf{x}$ 张成的子空间上的半正定性，可得界

$$
\alpha(G)\leqslant\frac{n}{1-\dfrac{k}{\lambda_n}}.
\qquad\square
$$

## 13.7 VC 维数

**定义 13.16（Vapnik–Chervonenkis）**：设 $\mathcal F\subseteq2^{[n]}$。对集合 $X\subseteq[n]$，若

$$
\mathcal F|_X=\{F\cap X:F\in\mathcal F\}=2^X,
$$

则称 $X$ 满足原文所称的 `shattered` 条件（原文表述为“$X$ is shattered by $\mathcal F$”）。$\mathcal F$ 的 VC 维数记为 $\operatorname{VC\text{-}dim}(\mathcal F)$，定义为满足上述条件的集合 $X$ 的最大基数。

**定理 13.17（Sauer–Shelah–Perles 引理）**：若 $\mathcal F\subseteq2^{[n]}$ 满足 $\operatorname{VC\text{-}dim}(\mathcal F)<k$，则

$$
|\mathcal F|\leqslant\sum_{i=0}^{k-1}\binom{n}{i}.
$$

（常记作 $\binom{n}{<k}$。）

**注 13.18**：对相交族而言，VC 维数通常较小。若 $\mathcal F$ 是 $\binom{[n]}{\leqslant k}$ 的相交子族，则 $\operatorname{VC\text{-}dim}(\mathcal F)\leqslant k$。
