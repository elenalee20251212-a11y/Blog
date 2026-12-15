---
title: 第 11 讲：多项式方法
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 11
---

# 第 11 讲

## 11.1 多项式方法

多项式方法的核心思想是将一个组合对象集 $S$ 嵌入多项式空间，并利用相应多项式空间的维数来估计 $S$ 的大小。

设 $S$ 是一个集合。我们考虑将它嵌入定义在某个集合 $X$ 上的多项式空间：

$$
S\hookrightarrow\{X\text{ 上的多项式}\}\twoheadrightarrow\{T\text{ 上的多项式}\},\qquad T\subseteq X.
$$

映射由 $s\mapsto P_s$ 给出。关键不等式将 $|S|$ 与求值矩阵的秩联系起来：

$$
\dim\{X\text{ 上的多项式}\}\geqslant\dim\{T\text{ 上的多项式}\}\geqslant\dim\operatorname{span}\{P_s:s\in S\}=\operatorname{rank}_{s\in S,\,t\in T}[P_s(t)].
$$

这里，矩阵 $M=[P_s(t)]$ 的行由 $s\in S$ 标记，列由 $t\in T$ 标记。若能证明 $M$ 满行秩（即多项式 $P_s$ 线性无关），则 $|S|\leqslant\dim\{X\text{ 上的多项式}\}$。

**例 11.1（示性向量与内积）**：对任意子集 $A\subseteq[n]$，令 $V_A\in\{0,1\}^n$ 为其示性列向量，定义为

$$
(V_A)_i=[i\in A]=\begin{cases}
1,&i\in A,\\
0,&i\notin A.
\end{cases}
$$

例如，若 $A=\{1,3,4\}\subseteq[5]$，则 $V_A=[1\ 0\ 1\ 1\ 0]^{\mathsf T}$。对 $x,y\in\{0,1\}^n$，定义内积 $x\cdot y$ 为取值于 $\mathbb{Z}$（而非 $\mathbb{F}_2$）的标准欧几里得内积：

$$
x\cdot y=\sum_{i=1}^{n}x_i y_i\in\mathbb{Z}.
$$

**关键性质**：对任意两个集合 $A,B$，其向量的点积计数它们交集的大小：

$$
V_A\cdot V_B=|A\cap B|.
$$

**例 11.2（基本相交条件）**：设 $P_A(x)$ 是关于列向量 $x$ 的多项式。考虑

$$
P_A(x)=\prod_{i=1}^{k-1}(x\cdot V_A-i).
$$

计算 $P_A(V_B)$：

$$
P_A(V_B)=\prod_{i=1}^{k-1}(|A\cap B|-i)=\begin{cases}
0,&|A\cap B|\in\{1,2,\ldots,k-1\},\\
\neq0,&\text{其他情形}.
\end{cases}
$$

**例 11.3（在相交族中的应用）**：设 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族。对 $A,B\in\mathcal{F}$，有 $|A\cap B|\geqslant1$。

- 若 $A=B$，则 $|A\cap B|=k$，乘积 $\prod_{i=1}^{k-1}(k-i)\neq0$。
- 若 $A\neq B$，由于二者相交，$1\leqslant|A\cap B|\leqslant k-1$，故 $P_A(V_B)=0$。

求值矩阵 $M=[P_A(V_B)]_{A,B\in\mathcal{F}}$ 是对角元非零的对角矩阵，因此满秩。

$$
|\mathcal{F}|=\operatorname{rank}M\leqslant\dim\{\mathbb{F}_2^n\text{ 上次数至多为 }k-1\text{ 的多线性多项式}\}.
$$

回顾，多线性多项式 $x=x_1^{d_1}\cdots x_n^{d_n}$（$d_j\in\{0,1\}$）的维数等于次数至多为 $k-1$ 的单项式个数：

$$
\dim=\binom{n}{\leqslant k-1}:=\sum_{i=0}^{k-1}\binom{n}{i}.
$$

由此得到上界 $|\mathcal{F}|\leqslant\binom{n}{\leqslant k-1}$，但它弱于 EKR 界 $\binom{n-1}{k-1}$。

**精确 EKR 界的证明**

为得到紧上界 $|\mathcal{F}|\leqslant\binom{n-1}{k-1}$，我们使用更精细的构造。固定 $a\in[n]$。将集合族 $\mathcal{F}$ 分成两部分，并引入辅助集合族 $\mathcal{G}$ 和 $\mathcal{H}$。

**集合与多项式的定义**：

- $\mathcal{F}_{\bar a}:=\{A\in\mathcal{F}:a\notin A\}$。
  - 多项式：$P_A(x):=\prod_{i=1}^{k-1}(x\cdot V_A-i)$。
  - 求值点：$W_A:=V_{[n]\setminus A\setminus\{a\}}$。
- $\mathcal{F}_a:=\{A\in\mathcal{F}:a\in A\}$。
  - 多项式：$P_A(x):=\prod_{i=0}^{k-2}(x\cdot V_{A\setminus\{a\}}-i)$。
  - 求值点：$W_A:=V_{A\setminus\{a\}}$。
- $\mathcal{G}:=\{S\subseteq[n]:a\in S,\ |S|\leqslant k-1\}$（含 $a$ 且大小至多为 $k-1$ 的子集）。
  - 多项式：$P_A(x):=\prod_{j\in A}x_j$。
  - 求值点：$W_A:=V_A$。
- $\mathcal{H}:=\{S\subseteq[n]:a\notin S,\ |S|\leqslant k-2\}$（不含 $a$ 且大小至多为 $k-2$ 的子集）。
  - 多项式：$P_A(x):=\left(\prod_{j\in A}x_j\right)(x\cdot V_{[n]}-(n-k-1))$。
  - 求值点：$W_A:=V_A$。

**矩阵分块分析**：考虑矩阵 $M$，其行由上述四个集合族中的 $A$ 标记，列由其中的 $B$ 标记。按 $\mathcal{F}_{\bar a},\mathcal{H},\mathcal{F}_a,\mathcal{G}$ 的顺序排列这些集合族，则矩阵呈现分块上三角结构：

$$
M=\begin{pmatrix}
M_{\mathcal{F}_{\bar a},\mathcal{F}_{\bar a}}&M_{\mathcal{F}_{\bar a},\mathcal{H}}&0&M_{\mathcal{F}_{\bar a},\mathcal{G}}\\
0&M_{\mathcal{H},\mathcal{H}}&M_{\mathcal{H},\mathcal{F}_a}&M_{\mathcal{H},\mathcal{G}}\\
0&0&M_{\mathcal{F}_a,\mathcal{F}_a}&0\\
0&0&0&M_{\mathcal{G},\mathcal{G}}
\end{pmatrix}.
$$

具体而言，对角块均为非奇异矩阵（或可经置换化为对角元非零的三角矩阵）。下面核查矩阵元 $P_A(W_B)$：

1. **分块 $\mathcal{F}_{\bar a}\times\mathcal{F}_{\bar a}$**：设 $A,B\in\mathcal{F}_{\bar a}$，则

$$
P_A(W_B)=\prod_{i=1}^{k-1}(V_{[n]\setminus B\setminus\{a\}}\cdot V_A-i).
$$

内积为 $|A\cap([n]\setminus B\setminus\{a\})|$。由于 $a\notin A$，这等于 $|A\setminus B|$。因此

$$
P_A(W_B)=\prod_{i=1}^{k-1}(|A\setminus B|-i).
$$

- 若 $A=B$，则 $|A\setminus B|=0$，乘积为 $(-1)(-2)\cdots(-(k-1))\neq0$。
- 若 $A\neq B$，由于 $A,B\in\mathcal{F}$ 且 $\mathcal{F}$ 是相交族，$|A\cap B|\geqslant1$。因此 $|A\setminus B|=k-|A\cap B|\in\{1,\ldots,k-1\}$，乘积为 $0$。

所以该分块是对角矩阵且满秩。

2. **分块 $\mathcal{F}_a\times\mathcal{F}_{\bar a}$（零块）**：对 $A\in\mathcal{F}_a$，$P_A$ 依赖于 $x\cdot V_{A\setminus\{a\}}$。对 $B\in\mathcal{F}_{\bar a}$，$W_B=V_{[n]\setminus B\setminus\{a\}}$。点积为 $|(A\setminus\{a\})\cap([n]\setminus B\setminus\{a\})|=|(A\setminus\{a\})\setminus B|$。由于 $A\in\mathcal{F}_a$、$B\in\mathcal{F}_{\bar a}$ 且 $A\cap B\neq\varnothing$，必有 $(A\setminus\{a\})\cap B\neq\varnothing$（因为 $a\notin B$）。因此 $|(A\setminus\{a\})\setminus B|\leqslant(k-1)-1=k-2$。多项式的根覆盖 $0,\ldots,k-2$，故 $P_A(W_B)=0$。

3. **$\mathcal{G}$ 和 $\mathcal{H}$ 的对角块**：它们是标准的包含矩阵（相对于集合包含关系呈三角形）。对 $A,B\in\mathcal{G}$，$P_A(W_B)=\prod_{j\in A}\mathbf{1}_{j\in B}=\mathbf{1}_{A\subseteq B}$。这构成一个对角元全为 $1$ 的三角矩阵。

**结论**：由于矩阵 $M$ 满秩，其行数至多为多项式空间的维数。以上定义的所有多项式次数都至多为 $k-1$。因此

$$
|\mathcal{F}_{\bar a}|+|\mathcal{H}|+|\mathcal{F}_a|+|\mathcal{G}|\leqslant\dim\{\mathbb{F}_2^n\text{ 上次数至多为 }k-1\text{ 的多项式}\}=\binom{n}{\leqslant k-1}.
$$

由矩阵分块的三角结构（以及单位块/对角块），有

$$
|\mathcal{F}_{\bar a}|+|\mathcal{H}|+|\mathcal{F}_a|+|\mathcal{G}|\leqslant\dim\{\mathbb{F}_2^n\text{ 上次数至多为 }k-1\text{ 的多项式}\}.
$$

利用 $|\mathcal{F}_{\bar a}|+|\mathcal{F}_a|=|\mathcal{F}|$，并代入辅助集合族的定义：

$$
|\mathcal{G}|=\binom{n}{\leqslant k-1}_{a},\qquad |\mathcal{H}|=\binom{n}{\leqslant k-2}_{\bar a}.
$$

这里，记号 $\binom{n}{\leqslant r}_{a}$ 表示 $[n]$ 中大小至多为 $r$ 且包含 $a$ 的子集数，下标 $\bar a$ 表示不包含 $a$。注意：

$$
\binom{n}{\leqslant k-1}_{a}=\binom{n-1}{\leqslant k-2},\qquad
\binom{n}{\leqslant k-2}_{\bar a}=\binom{n-1}{\leqslant k-2}.
$$

多项式空间的维数按 Pascal 恒等式分解：

$$
\dim=\binom{n}{\leqslant k-1}=\binom{n-1}{\leqslant k-1}+\binom{n-1}{\leqslant k-2}.
$$

将这些值代入不等式：

$$
|\mathcal{F}|+\binom{n-1}{\leqslant k-2}+\binom{n-1}{\leqslant k-2}
\leqslant\binom{n-1}{\leqslant k-1}+\binom{n-1}{\leqslant k-2}.
$$

两边减去 $\binom{n-1}{\leqslant k-2}$：

$$
|\mathcal{F}|+\binom{n-1}{\leqslant k-2}\leqslant\binom{n-1}{\leqslant k-1}.
$$

移项得

$$
|\mathcal{F}|\leqslant\binom{n-1}{\leqslant k-1}-\binom{n-1}{\leqslant k-2}=\binom{n-1}{k-1}.
$$

这就完成了 EKR 界的证明。

# 第 11 讲

## 11.2 $2^{[n]}$ 上的序

**定义 11.4**：设 $A,B\in 2^{[n]}$。约定 $\max\varnothing=-\infty$ 且 $\min\varnothing=+\infty$。

- **colexicographic order（colex）**：

$$
A\leqslant_{\mathrm{colex}}B\Longleftrightarrow\max(A\setminus B)\leqslant\max(B\setminus A).
$$

- **reverse lexicographic order（记作 lex$'$）**：

$$
A\leqslant_{\mathrm{lex}'}B\Longleftrightarrow\min(A\setminus B)\leqslant\min(B\setminus A).
$$

- **lexicographic order（记作 lex）**：

$$
A\leqslant_{\mathrm{lex}}B\Longleftrightarrow A\subseteq B\text{ 或 }(A\not\subseteq B\text{ 且 }A\leqslant_{\mathrm{lex}'}B).
$$

**命题 11.5**：关系 $\leqslant_{\mathrm{colex}}$、$\leqslant_{\mathrm{lex}'}$ 和 $\leqslant_{\mathrm{lex}}$ 都是 $2^{[n]}$ 上的全序。

*证明*：将它们嵌入已知的有序集合中即可验证这些关系都是全序。

- **colex**：通过二进制表示映射

$$
(2^{[n]},\leqslant_{\mathrm{colex}})\hookrightarrow(\mathbb{N},\leqslant),\qquad A\longmapsto\sum_{i\in A}2^i.
$$

- **lex$'$**：通过映射

$$
(2^{[n]},\leqslant_{\mathrm{lex}'})\hookrightarrow(\mathbb{R},\leqslant),\qquad A\longmapsto\sum_{i\in A}-2^{-i}.
$$

- **lex**：映射 $(2^{[n]},\leqslant_{\mathrm{lex}})\hookrightarrow(\mathbb{N}^n,\leqslant_{\mathrm{lex}})$。对于大小为 $k$ 的子集，将 $A=\{a_1<\cdots<a_k\}$ 映到元组 $(a_1,\ldots,a_k)$。$\square$

**例 11.6**：考察 $2^{[4]}$ 上的这些序（为简洁起见，将子集写成字符串，例如 $12$ 表示 $\{1,2\}$）：

- **colex**：按最大元素排列。

$$
\varnothing<1<2<12<3<13<23<123<4<14<\cdots<1234.
$$

- **lex$'$**：按最小元素排列（优先次序相反）。

$$
1234<123<124<12<\cdots<3<4<\varnothing.
$$

- **lex**：字典序。

$$
\varnothing<1<12<123<1234<124<\cdots<3<34<4.
$$

**命题 11.7**：在各层上，colex 序与字典序的反序之间存在同构：

$$
\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}}\right)\simeq\left(\binom{[n]}{k},\geqslant_{\mathrm{lex}}\right).
$$

该同构由映射 $A\mapsto A^{\mathrm{co}}$ 给出，其中 $A^{\mathrm{co}}:=\{n-i+1:i\in A\}$。

**注 11.8**：

- 若限制在单独一层 $\binom{[n]}{k}$ 上，则 $\leqslant_{\mathrm{lex}'}$ 与 $\leqslant_{\mathrm{lex}}$ 两个序相同。
- 另一个有用的同构是 $\left(\binom{[n]}{k},\geqslant_{\mathrm{lex}}\right)\simeq\left(\binom{[n]}{n-k},\leqslant_{\mathrm{lex}}\right)$，由补集映射 $A\mapsto\bar A:=[n]\setminus A$ 给出。

**定义 11.9（移位偏序）**：设 $A,B\in\binom{[n]}{k}$，其元素按递增顺序写为 $A=\{a_1<\cdots<a_k\}$ 和 $B=\{b_1<\cdots<b_k\}$。定义移位偏序如下：

$$
A\leqslant_{\mathrm{shift}}B\Longleftrightarrow a_i\leqslant b_i\quad\text{对所有 }i=1,\ldots,k.
$$

**命题 11.10**：$A\leqslant_{\mathrm{shift}}B$ 当且仅当 $A$ 可以由 $B$ 经过一系列移位操作得到：

$$
A=S_{i_\ell j_\ell}(\cdots S_{i_1j_1}(B)\cdots),
$$

其中每个 $S_{ij}$ 在 $i<j$ 且 $i\notin B$ 时将 $j$ 替换为 $i$。

**推论 11.11**：若 $\mathcal{F}\subseteq\binom{[n]}{k}$ 对所有移位操作均保持不变（原文称 left-compressed），则

$$
B\in\mathcal{F}\text{ 且 }A\leqslant_{\mathrm{shift}}B\Longrightarrow A\in\mathcal{F}.
$$

**例 11.12**：比较 $\binom{[4]}{2}$ 上的这些序。

```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=small, column sep=large]
\text{colex 序} & & \text{字典序} & & & \text{移位偏序} & \\
34 \arrow[d, no head] & & 34 \arrow[d, no head] & & & 34 \arrow[d, no head] & \\
24 \arrow[d, no head] & & 24 \arrow[d, no head] & & & 24 \arrow[dl, no head] \arrow[dr, no head] & \\
14 \arrow[d, no head] & & 23 \arrow[d, no head] & & 14 \arrow[dr, no head] & & 23 \arrow[dl, no head] \\
23 \arrow[d, no head] & & 14 \arrow[d, no head] & & & 13 \arrow[d, no head] & \\
13 \arrow[d, no head] & & 13 \arrow[d, no head] & & & 12 & \\
12 & & 12 & & & &
\end{tikzcd}
```

## 11.3 初始段

**定义 11.13**：称一对 $(X,\leqslant)$ 为良序，如果：

- 它是全序；
- $X$ 的每个非空子集都有最小元。

对于良序集 $(X,\leqslant)$ 和整数 $m$，定义大小为 $m$ 的初始段：

$$
\operatorname{Init}(X,\leqslant,m):=\{x\in X:|\{y\in X:y<x\}|<m\}.
$$

换言之，它是 $X$ 中最小的 $m$ 个元素组成的集合。

**定义 11.14（集合族的积）**：设 $\mathcal{F}\subseteq 2^X$、$\mathcal{G}\subseteq 2^Y$，且 $X\cap Y=\varnothing$。定义它们的积为

$$
\mathcal{F}\boxtimes\mathcal{G}:=\{A\cup B:A\in\mathcal{F},\ B\in\mathcal{G}\}.
$$

**例 11.15**：考虑 $2^{[n]}$ 上 colex 序中的初始段 $\operatorname{Init}(2^{[n]},\leqslant_{\mathrm{colex}},m)$。令 $a$ 为满足 $2^a\leqslant m<2^{a+1}$ 的唯一整数。该初始段可以递归分解为

$$
\operatorname{Init}(m)=2^{[a]}\sqcup\left(\operatorname{Init}(m-2^a)\boxtimes\{\{a+1\}\}\right).
$$

这里，$2^{[a]}$ 表示前 $2^a$ 个子集（即 $[a]$ 的所有子集），其余部分由余数对应的初始段中的集合添上 $a+1$ 得到。

**例 11.16**：计算 $2^{[4]}$ 上 colex 序中的 $\operatorname{Init}(14)$。注意 $14=2^3+2^2+2^1=8+4+2$。

$$
\begin{aligned}
\operatorname{Init}(14)&=2^{[3]}\sqcup\left(\operatorname{Init}(6)\boxtimes\{\{4\}\}\right)\\
&=2^{[3]}\sqcup\left(\left(2^{[2]}\sqcup\operatorname{Init}(2)\boxtimes\{3\}\right)\boxtimes\{4\}\right)\\
&=2^{[3]}\sqcup\left(2^{[2]}\boxtimes\{4\}\right)\sqcup\left(2^{[1]}\boxtimes\{3,4\}\right).
\end{aligned}
$$

**定理 11.17（$2^{[n]}$ 的一般公式）**：设 $m$ 的二进制展开为 $m=2^{a_k}+2^{a_{k-1}}+\cdots+2^{a_1}$，其中 $a_k>a_{k-1}>\cdots>a_1\geqslant0$。则

$$
\begin{aligned}
\operatorname{Init}(2^{[n]},\leqslant_{\mathrm{colex}},m)
={}&2^{[a_k]}\sqcup\left(2^{[a_{k-1}]}\boxtimes\{\{a_k+1\}\}\right)\\
&\sqcup\left(2^{[a_{k-2}]}\boxtimes\{\{a_{k-1}+1,a_k+1\}\}\right)\sqcup\cdots\\
&\sqcup\left(2^{[a_1]}\boxtimes\{\{a_2+1,\ldots,a_k+1\}\}\right).
\end{aligned}
$$

**例 11.18**：考虑 $\binom{[n]}{k}$ 上 colex 序中的 $\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)$。选取 $a$ 使得 $\binom{a}{k}\leqslant m<\binom{a+1}{k}$。递归结构为

$$
\operatorname{Init}(m)=\binom{[a]}{k}\sqcup\left(\operatorname{Init}\left(\binom{[n]}{k-1},\leqslant_{\mathrm{colex}},m-\binom{a}{k}\right)\boxtimes\{\{a+1\}\}\right).
$$

**定理 11.19（$\binom{[n]}{k}$ 的一般公式）**：任意整数 $m$ 都可以唯一地写成 $k$-cascade representation（也称 combinatorial number system），其展开式为：

$$
m=\binom{a_\ell}{k}+\binom{a_{\ell-1}}{k-1}+\cdots+\binom{a_1}{k-\ell+1},
$$

其中 $a_\ell>a_{\ell-1}>\cdots>a_1\geqslant0$。则

$$
\begin{aligned}
\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)
={}&\binom{[a_\ell]}{k}\sqcup\left(\binom{[a_{\ell-1}]}{k-1}\boxtimes\{\{a_\ell+1\}\}\right)\\
&\sqcup\cdots\sqcup\left(\binom{[a_1]}{k-\ell+1}\boxtimes\{\{a_2+1,\ldots,a_\ell+1\}\}\right).
\end{aligned}
$$

## 11.4 下影

**定义 11.20**：设 $\mathcal{F}$ 是一个集合族。$\mathcal{F}$ 的下影（shadow）定义为

$$
\partial\mathcal{F}:=\{A\setminus\{i\}:i\in A,\ A\in\mathcal{F}\}.
$$

对于 uniform 集合族 $\mathcal{F}\subseteq\binom{[n]}{k}$（其中所有集合的基数均为 $k$），其下影包含于 $\binom{[n]}{k-1}$ 中。

**问题**：$\partial\mathcal{F}$ 的大小是多少？

**引理 11.21（下影的乘积法则）**：设 $\mathcal{F}\subseteq2^X$ 且 $\mathcal{G}\subseteq2^Y$，其中 $X\cap Y=\varnothing$。则

$$
\partial(\mathcal{F}\boxtimes\mathcal{G})=(\partial\mathcal{F}\boxtimes\mathcal{G})\sqcup(\mathcal{F}\boxtimes\partial\mathcal{G}).
$$

**例 11.22**：考虑 $2^{[n]}$ 上 colex 序中的初始段。设整数 $m$ 的二进制展开为 $m=\sum_{i=1}^{\ell}2^{a_i}$，其中 $a_\ell>a_{\ell-1}>\cdots>a_1\geqslant0$。该初始段的下影为

$$
\partial\operatorname{Init}(2^{[n]},\leqslant_{\mathrm{colex}},m)=\bigcup_{i=1}^{\ell}\left((2^{[a_i]}\setminus\{[a_i]\})\boxtimes\{\{a_{i+1}+1,\ldots,a_\ell+1\}\}\right).
$$

这里，$2^{[a_i]}\setminus\{[a_i]\}$ 表示 $[a_i]$ 的幂集去掉集合 $[a_i]$ 本身。下影的大小为

$$
\left|\partial\operatorname{Init}(2^{[n]},\leqslant_{\mathrm{colex}},m)\right|=\sum_{i=1}^{\ell}(2^{a_i}-1)=\left(\sum_{i=1}^{\ell}2^{a_i}\right)-\ell=m-\ell.
$$

**定理 11.23（Kruskal-Katona）**：设 $m$ 为整数。可将 $m$ 唯一地写成 $k$-cascade representation，其展开式为：

$$
m=\binom{a_\ell}{k}+\binom{a_{\ell-1}}{k-1}+\cdots+\binom{a_1}{k-\ell+1},
$$

其中 $a_\ell>a_{\ell-1}>\cdots>a_1\geqslant0$。colex 序中初始段的下影为

$$
\partial\operatorname{Init}\left(\binom{[n]}{k},\leqslant_{\mathrm{colex}},m\right)=\bigcup_{i=1}^{\ell}\left(\binom{[a_i]}{k-\ell+i-1}\boxtimes\{\{a_{i+1}+1,\ldots,a_\ell+1\}\}\right).
$$

**注 11.24**：此公式依赖于 $\partial\binom{X}{r}=\binom{X}{r-1}$ 这一事实。因此，下影的大小为

$$
|\partial\operatorname{Init}(m)|=\binom{a_\ell}{k-1}+\binom{a_{\ell-1}}{k-2}+\cdots+\binom{a_1}{k-\ell}.
$$
