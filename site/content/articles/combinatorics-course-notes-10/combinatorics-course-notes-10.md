---
title: 第 10 讲：Katona's Cycle Method 与移位法
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 10
---

# 第 10 讲

**定理 10.1（EKR 唯一性）**：当 $n>2k$ 时，$\binom{[n]}{k}$ 中的极值相交族都是星形族。也就是说，若 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族且 $|\mathcal{F}|=\binom{n-1}{k-1}$，则存在 $i\in[n]$ 使得

$$
\mathcal{F}=\mathrm{Star}_i:=\left\{A\in\binom{[n]}{k}:i\in A\right\}.
$$

## 10.1 Katona’s Cycle Method

设 $\pi$ 是 $[n]$ 的一个 cyclic permutation（原文亦写 order），即将 $[n]$ 的元素按圆周排列并视旋转为同一对象。对每个 $\pi$，考虑由其 $k$-interval（沿圆周连续的 $k$ 个元素）组成的集合：

$$
\mathcal{C}_{\pi}:=\{I\subseteq[n]:I\text{ 是 }\pi\text{ 的一个 }k\text{-区间}\}.
$$

若 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族，则它在该循环上的限制 $\mathcal{F}\cap\mathcal{C}_{\pi}$ 仍是相交族。

**$n>2k$ 的情形**：若 $\mathcal{F}$ 是 $\binom{[n]}{k}$ 中的极值相交族，则它与循环的交 $\mathcal{F}\cap\mathcal{C}_{\pi}$ 必须是 $\mathcal{C}_{\pi}$ 中的极值相交族。这意味着该交集是循环上的一个星形族：对某个元素 $x_{\pi}\in[n]$，

$$
\mathcal{F}\cap\mathcal{C}_{\pi}=\mathrm{Star}_{x_{\pi}}\cap\mathcal{C}_{\pi}.
$$

这表示限制后的集合族中的每个区间都必须经过某个特定点。因此

$$
\Longrightarrow\quad \exists\text{ 点 }x_{\pi}\in\bigcap_{I\in\mathcal{F}\cap\mathcal{C}_{\pi}}I.
$$

反设存在 $C\in\mathcal{F}$，使得 $x_{\pi}\notin C$。我们分析 $C$ 与一些特定集合 $A,B$ 的关系，其中 $A,B$ 是 $\mathcal{C}_{\pi}$ 中满足 $A\cap B=\{x_{\pi}\}$ 的区间。

- **情形 1：$C\setminus A\setminus B\neq\varnothing$。** 构造一个 cyclic order $\sigma$，使 $C$ 成为 $\sigma$ 的一个 $k$-interval。由于 $\mathcal{F}$ 是极值族，$\mathcal{F}\cap\mathcal{C}_{\sigma}$ 中的一个 $k$-interval 必须包含公共点 $x_{\sigma}$。这意味着

$$
x_{\sigma}\in B\cap C.
$$

令 $D$ 为从 $C\setminus A$ 中第一个点开始的 $k$-区间。于是 $x_{\sigma}\in D$，这意味着 $D\in\mathcal{F}$。然而，按构造有 $A\cap D=\varnothing$。这与 $\mathcal{F}$ 的相交性质矛盾（这里假设 $A\in\mathcal{F}$）。

- **情形 2：$C\setminus A\setminus B=\varnothing$。** 这意味着 $C\subseteq A\cup B$，从而 $x_{\sigma}\in C$。分两种子情形：

  1. 若 $x_{\sigma}\in B\cap C$，考虑一个从 $C\setminus A$ 中第一个点开始的区间 $B'$。于是 $x_{\sigma}\in B'$，但 $A\cap B'=\varnothing$，矛盾。
  2. 若 $x_{\sigma}\in A\cap C$，类似于子情形 1 可得矛盾。

因此，我们证明了前面所述的 Circle Lemma：

$$
\mathcal{F}\subseteq\mathcal{C}_{\pi}\text{ 且 }\mathcal{F}\text{ 是相交族}
\quad\Longrightarrow\quad |\mathcal{F}|\leqslant k
\qquad(n>2k).
$$

**注 10.2**：在边界情形 $n=2k$ 时，极值族未必是星形族。例如，在 $\binom{[4]}{2}$ 中，

$$
\mathcal{F}=\bigl\{\{1,2\},\{2,4\},\{1,4\}\bigr\}.
$$

该族的大小为 $3=\binom{4-1}{2-1}$，但它不是星形族（它同构于 $K_3$）。

## 10.2 移位法（shifting method）

集合 $A$ 上的移位算子 $S_{ij}$ 定义为

$$
S_{ij}(A):=\begin{cases}
(A\setminus\{j\})\cup\{i\},&i\notin A,\ j\in A,\\
A,&\text{其他情形}.
\end{cases}
$$

集合族 $\mathcal{F}$ 的移位定义为 $S_{ij}(\mathcal{F}):=\{S_{ij}(A):A\in\mathcal{F},\ S_{ij}(A)\notin\mathcal{F}\}\cup\{A:A\in\mathcal{F},\ S_{ij}(A)\in\mathcal{F}\}$。

本质上，若移位后的集合尚未在集合族中，就用移位后的集合替换原集合 $A$。

**例 10.3**：考虑集合族 $\mathcal{F}=\{\{2,3,4\},\{1,3,4\}\}$ 上的移位过程。令 $A_1=\{2,3,4\}$、$A_2=\{1,3,4\}$。

- **移位 $S_{12}$**：计算得 $S_{12}(A_1)=\{1,3,4\}$。由于 $\{1,3,4\}\in\mathcal{F}$，集合 $A_1$ 保留在 $S_{12}(\mathcal{F})$ 中（不被替换）。由于 $2\notin A_2$，$A_2$ 不发生移位。因此 $\mathcal{F}=S_{12}(\mathcal{F})$。
- **移位 $S_{13}$**：由于 $1\in A_2$，$A_2$ 不发生移位。对 $A_1$，有 $S_{13}(A_1)=\{2,1,4\}=\{1,2,4\}$。由于 $\{1,2,4\}\notin\mathcal{F}$，我们用 $S_{13}(A_1)$ 替换 $A_1$。因此 $S_{13}(\mathcal{F})=\{\{1,2,4\},\{1,3,4\}\}$。

**注 10.4**：移位算子具有以下性质：

1. **保持大小**：$|S_{ij}(A)|=|A|$ 且 $|S_{ij}(\mathcal{F})|=|\mathcal{F}|$。
2. **幂等性**：$S_{ij}(S_{ij}(A))=S_{ij}(A)$ 且 $S_{ij}(S_{ij}(\mathcal{F}))=S_{ij}(\mathcal{F})$。
3. **权重下降**：定义 $\operatorname{wt}(A):=\sum_{a\in A}a$，以及 $\operatorname{wt}(\mathcal{F}):=\sum_{A\in\mathcal{F}}\operatorname{wt}(A)$。当 $i<j$ 时：
   - 若 $S_{ij}(A)\neq A$，则 $\operatorname{wt}(S_{ij}(A))<\operatorname{wt}(A)$。
   - 若 $S_{ij}(\mathcal{F})\neq\mathcal{F}$，则 $\operatorname{wt}(S_{ij}(\mathcal{F}))<\operatorname{wt}(\mathcal{F})$。

这意味着，反复施行移位操作（其中 $i<j$）最终必会终止。

**定义 10.5**：若对所有 $1\leqslant i<j\leqslant n$ 都有 $S_{ij}(\mathcal{F})=\mathcal{F}$，则称集合族 $\mathcal{F}$ 对所有这些移位保持不变（原文称 left-compressed 或 left-shifted）。

**命题 10.6**：若 $\mathcal{F}$ 是相交族，则 $S_{ij}(\mathcal{F})$ 也是相交族。

*证明*：设 $A,B\in S_{ij}(\mathcal{F})$。我们要证明 $A\cap B\neq\varnothing$。

- **情形 1：$i\notin A$ 且 $i\notin B$。** 此时 $A,B\in\mathcal{F}$（它们不是通过移位而获得的）。由于 $\mathcal{F}$ 是相交族，$A\cap B\neq\varnothing$。
- **情形 2：$i\in A$ 且 $i\notin B$。** 不妨设 $i\in A$ 且 $i\notin B$。
  - **子情形 2.1：$A\in\mathcal{F}$。** 因为 $i\notin B$，$B$ 不可能是通过移位 $S_{ij}$ 得到的（该移位会引入 $i$）。因此 $B\in\mathcal{F}$。由 $\mathcal{F}$ 的相交性质，$A\cap B\neq\varnothing$。
  - **子情形 2.2：$A\notin\mathcal{F}$。** 这意味着 $A$ 是由某个 $A'\in\mathcal{F}$ 移位得到的。具体而言，$A=S_{ij}(A')=(A'\setminus\{j\})\cup\{i\}$，其中 $j\in A'$ 且 $i\notin A'$。与上面相同，$B\in\mathcal{F}$。由于 $\mathcal{F}$ 是相交族，$A'\cap B\neq\varnothing$。

  若 $A'\cap B\neq\{j\}$，则存在 $x\in A'\cap B$ 且 $x\neq j$。因为 $x\in A'$ 且 $x\neq j$，所以 $x\in A$。因此 $x\in A\cap B$，从而 $A\cap B\neq\varnothing$。

  若 $A'\cap B=\{j\}$，则考察对 $B$ 的移位。此时 $j\in B$ 且 $i\notin B$，所以 $S_{ij}(B)=(B\setminus\{j\})\cup\{i\}\neq B$。由于 $B\in S_{ij}(\mathcal{F})$（按假设），必有该移位被“阻止”，即 $S_{ij}(B)\in\mathcal{F}$。然而 $S_{ij}(B)\cap A'=((B\setminus\{j\})\cup\{i\})\cap A'=\varnothing$，因为 $A'\cap B=\{j\}$ 且 $i\notin A'$。于是 $S_{ij}(B)\in\mathcal{F}$ 与 $A'\in\mathcal{F}$ 不相交，这与 $\mathcal{F}$ 是相交族矛盾。$\square$

现在设 $\mathcal{F}$ 是相交族，并满足定义 10.5 中的移位不变条件（原文称 left-compressed）。根据元素 $n$ 将 $\mathcal{F}$ 分解：

- $\mathcal{G}:=\mathcal{F}_n|_{[n-1]}=\{A\setminus\{n\}:A\in\mathcal{F},\ n\in A\}$。
- $\mathcal{H}:=\mathcal{F}_{\bar n}=\{A\in\mathcal{F}:n\notin A\}$。

注意，$\mathcal{F}=\{G\cup\{n\}:G\in\mathcal{G}\}\cup\mathcal{H}$。

**断言**：$\mathcal{G}$ 是相交族，$\mathcal{H}$ 也是相交族。

*断言的证明*：$\mathcal{H}$ 是 $\mathcal{F}$ 的子族，所以它是相交族。对于 $\mathcal{G}$，反设不然，则存在 $A',B'\in\mathcal{G}$ 使 $A'\cap B'=\varnothing$。令 $A=A'\cup\{n\}$、$B=B'\cup\{n\}$。则 $A,B\in\mathcal{F}$ 且 $A\cap B=\{n\}$。取 $x\in[n-1]\setminus(A\cup B)$。考虑集合 $C=(A\setminus\{n\})\cup\{x\}$。注意，$C=S_{xn}(A)$。由于 $\mathcal{F}$ 满足定义 10.5 的移位不变条件且 $x<n$，若 $A\in\mathcal{F}$，则 $S_{xn}(A)$ 应属于 $\mathcal{F}$（除非它原本就在其中）。然而 $C\cap B=((A\setminus\{n\})\cup\{x\})\cap(B'\cup\{n\})=\varnothing$（因为 $A'\cap B'=\varnothing$ 且 $x\notin B$）。这意味着 $C\notin\mathcal{F}$，但由移位不变条件，必须有 $S_{xn}(A)\in\mathcal{F}$，矛盾。$\square$

因此 $\mathcal{G}\subseteq\binom{[n-1]}{k-1}$ 且 $\mathcal{H}\subseteq\binom{[n-1]}{k}$。由关于 $n$ 的归纳法，

$$
|\mathcal{F}|=|\mathcal{G}|+|\mathcal{H}|
\leqslant\binom{n-2}{k-2}+\binom{n-2}{k-1}
=\binom{n-1}{k-1}.
$$

现在考虑满足移位不变条件、且 $n>2k$ 的极值相交族。

- 基础情形 $k=1$ 是平凡的。
- 有不交并分解 $\mathcal{F}\cong\mathcal{G}\sqcup\mathcal{H}$。
- 由于 $|\mathcal{F}|=\binom{n-1}{k-1}$，归纳步骤中的等号成立。因此，$\mathcal{G}$ 必须是 $\binom{[n-1]}{k-1}$ 中的一个极值族。
- 由归纳假设，$\mathcal{G}$ 是以 $1$ 为中心的星形族（因为它满足移位不变条件，中心必须是 $1$）：

$$
\mathcal{G}=\left\{A\in\binom{[n-1]}{k-1}:1\in A\right\}.
$$

**断言**：对每个 $A\in\mathcal{H}$，都有 $1\in A$。

*断言的证明*：反设不然，则存在 $A\in\mathcal{H}$ 使 $1\notin A$。由于 $n>2k$，可在补集 $\bar A:=[n]\setminus A$ 中选取一个同时包含 $1$ 和 $n$、且含 $k$ 个元素的子集 $B$。令 $B'=B\setminus\{n\}$。则 $B'$ 是 $[n-1]$ 中含 $k-1$ 个元素的子集，且 $1\in B'$。由于 $\mathcal{G}$ 是以 $1$ 为中心的星形族，$B'\in\mathcal{G}$。根据 $\mathcal{G}$ 的定义，这意味着 $B=B'\cup\{n\}\in\mathcal{F}$。然而 $A\in\mathcal{H}\subseteq\mathcal{F}$，并且按构造 $A\cap B=\varnothing$。这与 $\mathcal{F}$ 是相交族矛盾。

由此断言，$\mathcal{H}$ 中每个集合都包含 $1$。根据 $\mathcal{G}$ 的结构，$\mathcal{F}$ 中每个包含 $n$ 的集合也都包含 $1$。因此，$\mathcal{F}$ 中每个集合都包含 $1$。于是，满足移位不变条件的极值相交族只有 $\mathrm{Star}_1$。

**命题 10.7**：设 $\mathcal{F}$ 是相交族。$S_{ij}(\mathcal{F})$ 是 $\mathrm{Star}_x$ 族，当且仅当 $\mathcal{F}$ 是 $\mathrm{Star}_y$ 族。

*极值族结构的证明*：设 $\mathcal{F}$ 是极值相交族。施行一列移位操作，将 $\mathcal{F}$ 变为满足移位不变条件的集合族 $\mathcal{F}^*$。由于移位保持集合族大小及相交性质，$\mathcal{F}^*$ 仍是极值相交族。由前一结论，$\mathcal{F}^*$ 必为 $\mathrm{Star}_1$。由于移位操作的“逆过程”保持星形族性质（如下所证），原集合族 $\mathcal{F}$ 也必为星形族。

移位操作 $S_{ij}$（其中 $i<j$）作用在以 $x$ 为中心的星形族上如下：

$$
S_{ij}(\mathrm{Star}_x)=\begin{cases}
\mathrm{Star}_i,&x=j,\\
\mathrm{Star}_x,&x\neq j.
\end{cases}
$$

因此，若 $\mathcal{F}$ 是星形族，则 $S_{ij}(\mathcal{F})$ 也是星形族。

现在证明反向。设 $S_{ij}(\mathcal{F})=\mathrm{Star}_x$。

- **情形 1：$x\neq i$。** 这意味着 $\mathcal{F}=\mathrm{Star}_x$。（如果 $\mathcal{F}$ 不是星形族，移位不可能“偶然”得到以 $x\neq i$ 为中心的星形族。）
- **情形 2：$x=i$。** 目标是证明 $\mathcal{F}$ 必为 $\mathrm{Star}_i$ 或 $\mathrm{Star}_j$。

  要使 $S_{ij}(\mathcal{F})=\mathrm{Star}_i$，一个必要条件是对所有 $A\in\mathcal{F}$，都有 $A\cap\{i,j\}\neq\varnothing$。我们可将这样的集合族分解如下：

$$
\begin{aligned}
\mathcal{F}
={}&\bigl\{\{i,j\}\cup A:A\in\mathcal{A}_1\subseteq\tbinom{[n]\setminus\{i,j\}}{k-2}\bigr\}\\
&\cup\bigl\{\{i\}\cup A:A\in\mathcal{A}_2\subseteq\tbinom{[n]\setminus\{i,j\}}{k-1}\bigr\}\\
&\cup\bigl\{\{j\}\cup A:A\in\mathcal{A}_3\subseteq\tbinom{[n]\setminus\{i,j\}}{k-1}\bigr\}.
\end{aligned}
$$

令 $\mathcal{G}'=\mathcal{A}_2$、$\mathcal{H}'=\mathcal{A}_3$。我们要证明 $\mathcal{G}'=\varnothing$ 或 $\mathcal{H}'=\varnothing$。先证明断言 $\mathcal{G}'\cap\mathcal{H}'=\varnothing$。

*断言的证明*：反设存在 $A\in\mathcal{G}'\cap\mathcal{H}'$。由 $\mathcal{G}'$ 和 $\mathcal{H}'$ 的定义可知

$$
U:=\{i\}\cup A\in\mathcal{F},\qquad V:=\{j\}\cup A\in\mathcal{F}.
$$

现在考察移位算子 $S_{ij}$ 作用在 $V$ 上。注意 $S_{ij}(V)=(V\setminus\{j\})\cup\{i\}=\{i\}\cup A=U$。

根据集合族移位的定义，

$$
V\in S_{ij}(\mathcal{F})\quad\Longleftrightarrow\quad V\in\mathcal{F}\text{ 且 }S_{ij}(V)\in\mathcal{F}.
$$

由于 $V\in\mathcal{F}$ 且 $S_{ij}(V)=U\in\mathcal{F}$，可知 $V\in S_{ij}(\mathcal{F})$。然而已知 $S_{ij}(\mathcal{F})=\mathrm{Star}_i$，这要求其中每个集合都包含元素 $i$。但 $V=\{j\}\cup A$ 不含 $i$（因为 $A\subseteq[n]\setminus\{i,j\}$）。矛盾。因此 $\mathcal{G}'\cap\mathcal{H}'=\varnothing$。

由于 $\mathcal{F}$ 是相交族，$i$-部分中的任一集合都必须与 $j$-部分中的任一集合相交。对任意 $A\in\mathcal{G}'$、$B\in\mathcal{H}'$，有 $(\{i\}\cup A)\cap(\{j\}\cup B)\neq\varnothing$。因为 $i\neq j$ 且 $A,B\subseteq[n]\setminus\{i,j\}$，这意味着

$$
A\cap B\neq\varnothing.
$$

**定义 10.8**：Kneser 图 $K(n,k)$ 定义如下：

- **顶点**：$[n]$ 中所有含 $k$ 个元素的子集，即 $\binom{[n]}{k}$。
- **边**：若两个顶点 $A,B$ 满足 $A\cap B=\varnothing$，则它们相邻，记作 $A\sim B$。

**例 10.9（$K(4,2)$）**：顶点是 $\{1,2,3,4\}$ 中所有含两个元素的子集。该图由三条互不相交的边组成（即一个完美匹配）。

![K(4,2)的三个互不相交的边](例10.9-K(4,2)的完美匹配图.png)

**注 10.10**：Kneser 图的一个关键性质是：若 $n>2k$，则 $K(n,k)$ 连通。

回到证明。我们已经说明，$\mathcal{G}'$ 和 $\mathcal{H}'$ 是 Kneser 图 $K(n-2,k-1)$ 的顶点子集。

1. $\mathcal{G}'\cap\mathcal{H}'=\varnothing$（顶点集不交）。
2. 对任意 $A\in\mathcal{G}'$、$B\in\mathcal{H}'$，有 $A\cap B\neq\varnothing$。这意味着在 $K(n-2,k-1)$ 中，$\mathcal{G}'$ 与 $\mathcal{H}'$ 之间没有边。

此外，由极值族的大小可以推出 $\mathcal{G}'\cup\mathcal{H}'=\binom{[n-2]}{k-1}$（整个顶点集）。因此，$(\mathcal{G}',\mathcal{H}')$ 将 $K(n-2,k-1)$ 的顶点划分为两个互不连通的部分。由于 $n>2k\Longrightarrow n-2>2(k-1)$，图 $K(n-2,k-1)$ 连通。因此，两个集合中必有一个为空。

- 若 $\mathcal{G}'=\varnothing$，则 $\mathcal{F}$ 中不含形如 $\{i\}\cup A$ 的集合。这意味着 $\mathcal{F}=\mathrm{Star}_j$。
- 若 $\mathcal{H}'=\varnothing$，则 $\mathcal{F}$ 中不含形如 $\{j\}\cup A$ 的集合。这意味着 $\mathcal{F}=\mathrm{Star}_i$。

# 第 10 讲（续）

## 10.3 谱方法

我们可以利用谱图论导出 EKR 界，具体而言，是通过分析 Kneser 图的独立数。

**定义 10.11**：设 $G=(V,E)$ 是一个图。

- **独立集**（coclique，或 independent set）是顶点集 $V$ 的子集 $S\subseteq V$，其中任意两个顶点之间都没有边相连。
- **独立数**记作 $\alpha(G)$，是 $G$ 中独立集的最大大小。

**定理 10.12（Hoffman’s bound／ratio bound）**：设 $G$ 是一个有 $N$ 个顶点的 $d$-正则图。令 $A$ 为其邻接矩阵，定义为

$$
A_{ij}=\begin{cases}
1,&i\sim j,\\
0,&i\neq j.
\end{cases}
$$

设 $A$ 的特征值按降序排列为 $\lambda_1\geqslant\lambda_2\geqslant\cdots\geqslant\lambda_N$。则独立数满足

$$
\alpha(G)\leqslant\frac{N}{1-\lambda_1/\lambda_N}.
$$

**注 10.13**：由于 $G$ 是正则图，最大特征值为 $\lambda_1=d$（即顶点的度）。由于邻接矩阵的迹为零（$\operatorname{tr}(A)=\sum_i\lambda_i=0$），且 $d>0$，最小特征值 $\lambda_N$ 必须非正。

回顾，相交族 $\mathcal{F}\subseteq\binom{[n]}{k}$ 与 Kneser 图 $K(n,k)$ 中的一个独立集一一对应。因此，限制相交族大小等价于限制 $\alpha(K(n,k))$：

$$
|\mathcal{F}|\leqslant\alpha(K(n,k))
\leqslant\frac{|V(K(n,k))|}{1-\lambda_{\max}/\lambda_{\min}}.
$$

这里，顶点数为 $|V(K(n,k))|=\binom{n}{k}$。

**定理 10.14（Kneser 图的谱）**：Kneser 图 $K(n,k)$ 的特征值为

$$
\lambda^{(i)}=(-1)^i\binom{n-k-i}{k-i},\qquad 0\leqslant i\leqslant k.
$$

特征值 $\lambda^{(i)}$ 的重数为 $\binom{n}{i}-\binom{n}{i-1}$。

为应用 Hoffman’s bound，我们在 $n\geqslant2k$ 时确定最大、最小特征值：

- **最大特征值（$\lambda_{\max}$）**：在 $i=0$ 时取得，

$$
\lambda_1=\binom{n-k}{k}.
$$

这与该图是 $\binom{n-k}{k}$-正则图相符。

- **最小特征值（$\lambda_{\min}$）**：在 $i=1$ 时取得，

$$
\lambda_N=(-1)^1\binom{n-k-1}{k-1}=-\binom{n-k-1}{k-1}.
$$

将这些值代入 Hoffman’s bound：

$$
\begin{aligned}
|\mathcal{F}|\leqslant\alpha(K(n,k))
&\leqslant\frac{\binom{n}{k}}{1-\dfrac{\binom{n-k}{k}}{-\binom{n-k-1}{k-1}}}\\
&=\frac{\binom{n}{k}}{1+\dfrac{n-k}{k}}
\qquad\left(\text{利用 }\frac{\binom{m}{r}}{\binom{m-1}{r-1}}=\frac{m}{r}\right)\\
&=\frac{\binom{n}{k}}{\dfrac{k+n-k}{k}}\\
&=\frac{k}{n}\binom{n}{k}\\
&=\binom{n-1}{k-1}.
\end{aligned}
$$

这就重新得到了 Erdős–Ko–Rado 界。
