---
title: 第 9 讲：树计数与 Oddtown 问题
date: 2026-10-16
tags:
category: mathematics/combinatorics/combinatorics-course-notes
order: 9
---

# 第 9 讲

## 9.1 凯莱公式

**定理 9.1（species 导数的生成级数）**：设 $F'$ 是 species $F$ 的导数。

1. **生成函数（GS）**：$F'(z)=\dfrac{d}{dz}F(z)$。

2. **isotype generating series（IGS）**：$\widetilde{F'}(z)=\left(\dfrac{\partial}{\partial z_1}Z_F\right)(z,z^2,\ldots)$。

3. **循环指标级数（CIS）**：$Z_{F'}(z_1,z_2,\ldots)=\dfrac{\partial}{\partial z_1}Z_F(z_1,z_2,\ldots)$。

**例 9.2**：$\mathrm{Cyc}'=\mathrm{Lin}$。（一个循环的导数是一个线序：在循环上的某一点断开，就得到一个线序。）

**定理 9.3（pointing）**：$F^{\bullet}=Z\cdot F'$。

*证明*：

$$
\begin{aligned}
(Z\cdot F')[X]
&=\coprod_{\substack{X=A\cup B\\|A|=1}} Z[A]\times F'[B]\\
&=\coprod_{x\in X}\{x\}\times F[X\setminus\{x\}\cup\{*\}]\\
&\cong\coprod_{x\in X}F[X]
=X\times F[X]
=F^{\bullet}[X].
\end{aligned}
$$

$\square$

**定理 9.4（pointed species 的生成级数）**：

1. **生成函数（GS）**：$F^{\bullet}(z)=z\dfrac{d}{dz}F(z)$。
2. **isotype generating series（IGS）**：$\widetilde{F^{\bullet}}(z)=z\widetilde{F'}(z)=z\left(\dfrac{\partial}{\partial z_1}Z_F\right)(z,z^2,\ldots)$。

3. **循环指标级数（CIS）**：$Z_{F^{\bullet}}(z_1,z_2,\ldots)=z_1\dfrac{\partial}{\partial z_1}Z_F(z_1,z_2,\ldots)$。

**例 9.5**：令 $\mathrm{Tree}$ 表示树结构对应的 species。

![species 中树结构的示意图](例9.5-树的示意图.png)

不允许出现环（如下图所示）：

![不允许出现的环](例9.5-不允许出现的环.png)

令 $\mathrm{Tree}^{\bullet}$ 表示有根树结构对应的 species。

![带有根标记的有根树](例9.5-有根树及根标记.png)

考虑 species $E\circ\mathrm{Tree}^{\bullet}$，它表示由有根树组成的森林这一 species。一棵有根树由一个根顶点和一个有根树森林组成（这些有根树是附着在根上的子树）。因此有 species 同构

$$
\mathrm{Tree}^{\bullet}=Z\cdot(E\circ\mathrm{Tree}^{\bullet}).
$$

由此得到 $\mathrm{Tree}^{\bullet}(z)$ 的生成函数方程：

$$
\mathrm{Tree}^{\bullet}(z)=z\exp\bigl(\mathrm{Tree}^{\bullet}(z)\bigr).
$$

**定理 9.6（凯莱公式）**：$n$ 个顶点上的标号树数为 $n^{n-2}$。

*证明*：带两个指定顶点的树这一 species（树上指定两个顶点，分别作为起点和终点）同构于线序结构对应的 species 与有根树 species 的复合。两个指定顶点之间的路径构成一个线序，其余部分则以有根树的形式附着在这条路径上：

$$
\mathrm{Tree}^{\bullet\bullet}=\mathrm{Lin}\circ\mathrm{Tree}^{\bullet}.
$$

自映射对应的 species 可分解为

$$
\mathrm{End}=\mathrm{Perm}\circ\mathrm{Tree}^{\bullet}.
$$

**定义 9.7**：集合 $X$ 上的 species $\mathrm{End}$ 是所有从 $X$ 到自身的映射组成的集合：

$$
\mathrm{End}[X]:=\{f:X\to X\}.
$$

对任意这样的映射 $f$，原文将所有迭代像的交称为 $f$ 的 eventual image：

$$
\operatorname{eim}f:=\bigcap_{n\geqslant1}\operatorname{im}(f^n).
$$

$f$ 在其 eventual image 上的限制 $f|_{\operatorname{eim}f}$ 是该集合上的一个置换。不属于该集合的 $X$ 中元素组成一个森林，其根为 eventual image 中的元素。

生成函数（GS）满足

$$
\mathrm{Lin}(z)=\frac{1}{1-z}=\mathrm{Perm}(z).
$$

注意，尽管 $\mathrm{Lin}\not\cong\mathrm{Perm}$（作为 species），二者的指数生成函数相同。因此

$$
\mathrm{Tree}^{\bullet\bullet}(z)
=(\mathrm{Lin}\circ\mathrm{Tree}^{\bullet})(z)
=(\mathrm{Perm}\circ\mathrm{Tree}^{\bullet})(z)
=\mathrm{End}(z).
$$

提取系数，得到带两个指定顶点的树的数量与自映射总数之间的关系：

$$
\begin{aligned}
[z^n/n!]\,\mathrm{Tree}^{\bullet\bullet}(z)
&=[z^n/n!]\,\mathrm{End}(z),\\
n^2\cdot(\text{$n$ 个顶点上的树数})&=n^n,\\
\text{$n$ 个顶点上的树数}
&=\frac{n^n}{n^2}=n^{n-2}.
\end{aligned}
$$

$\square$

## 9.2 极值集合论

设 $[n]=\{1,2,\ldots,n\}$ 是底集。我们考虑子集族 $\mathcal{F}\subseteq2^{[n]}$。本领域关注的关键问题包括：

- **问题 1**：满足给定性质的集合族的最大规模是多少？
- **问题 2**：哪些是极值结构（达到该最大规模的集合族）？
- **问题 3**：哪些是极大结构（不违反该性质的前提下无法再扩大的集合族）？
- **问题 4**：什么是“几乎”达到极值的结构（稳定性问题）？

下面列出一些经典极值集合论问题，其定义由集合族 $\mathcal{F}$ 所满足的条件给出。

- **Even Town Problem**：对所有 $A,B\in\mathcal{F}$，$|A\cap B|$ 都是偶数。
- **Odd-Even Town Problem（Oddtown）**：对所有 $A\in\mathcal{F}$，$|A|$ 是奇数；且对所有互异的 $A,B\in\mathcal{F}$，$|A\cap B|$ 是偶数。
- **Even-Odd Town Problem**：对所有 $A\in\mathcal{F}$，$|A|$ 是偶数；且对所有互异的 $A,B\in\mathcal{F}$，$|A\cap B|$ 是奇数。
- **Erdős–Ko–Rado（EKR）问题**：固定 $k$，$\mathcal{F}$ 中每个集合的大小均为 $k$，且任意两个集合的交非空：

$$
|A|=k,\qquad |A\cap B|\neq\varnothing\quad\text{对所有 }A,B\in\mathcal{F}.
$$

原文此处将交集的基数与空集符号比较；其文字条件是交非空。公式按原文记号照录，不擅自改写。

- **Bollobás 问题**：每个集合的大小至多为 $n/2$，且任意两个集合的交非空：

$$
|A|\leqslant n/2,\qquad A\cap B\neq\varnothing\quad\text{对所有 }A,B\in\mathcal{F}.
$$

- **Sperner 定理**：集合族 $\mathcal{F}$ 是反链（没有一个集合包含另一个集合）：

$$
A\not\subseteq B\quad\text{对所有互异的 }A,B\in\mathcal{F}.
$$

- **Fisher 不等式**：固定 $k$ 和 $\lambda$，每个集合大小均为 $k$，且任意两个互异集合的交大小为 $\lambda$：

$$
|A|=k\quad\text{且}\quad|A\cap B|=\lambda
\quad\text{对所有互异的 }A,B\in\mathcal{F}.
$$

我们将幂集 $2^{[n]}$ 与域 $\mathbb{F}_2=\{0,1\}$ 上的向量空间 $\mathbb{F}_2^n$ 等同。对每个集合 $S\subseteq[n]$，将其对应到示性向量（characteristic vector）$v_S\in\mathbb{F}_2^n$。向量运算对应于下列集合运算：

$$
0\cdot S:=\varnothing,\qquad
1\cdot S:=S,\qquad
S+T:=(S\setminus T)\cup(T\setminus S)\quad\text{（对称差）}.
$$

设 $\mathcal{F}\subseteq2^{[n]}$ 是集合族。定义关联矩阵 $M$：行由 $i\in[n]$ 标记，列由 $A\in\mathcal{F}$ 标记；若 $i\in A$，则矩阵元 $M_{i,A}=1$，否则 $M_{i,A}=0$。因此 $M$ 是 $n\times|\mathcal{F}|$ 矩阵。

乘积 $M^{\mathsf T}M$ 是一个 $|\mathcal{F}|\times|\mathcal{F}|$ 矩阵（Gram 矩阵），其矩阵元表示集合之间交集的大小。$M^{\mathsf T}M$ 的行和列都由 $\mathcal{F}$ 中的集合标记：

$$
M^{\mathsf T}M=(|A\cap B|)_{A,B\in\mathcal{F}}.
$$

对于一对集合 $(A,B)$，相应矩阵元由它们的示性向量内积计算：

$$
(M^{\mathsf T}M)_{A,B}
=\sum_{i\in[n]}\mathbf{1}_{i\in A}\cdot\mathbf{1}_{i\in B}
=|A\cap B|.
$$

注意：尽管这些向量定义在 $\mathbb{F}_2^n$ 中，此处计算内积时是在整数环 $\mathbb{Z}$（或实数域 $\mathbb{R}$）上进行的，以得到精确的交集大小，而不只是其奇偶性。

## 9.3 Odd-Even Town Problem（Oddtown）

**定理 9.8（Oddtown）**：设 $\mathcal{F}\subseteq2^{[n]}$ 是满足下列条件的子集族：

1. 对所有 $A\in\mathcal{F}$，$|A|$ 是奇数。
2. 对所有互异的 $A,B\in\mathcal{F}$，$|A\cap B|$ 是偶数。

则 $|\mathcal{F}|\leqslant n$。

**例 9.9**：满足 Oddtown 条件的一个典范集合族是单元素集族：

$$
\mathcal{F}:=\bigl\{\{1\},\{2\},\ldots,\{n\}\bigr\}.
$$

该集合族的大小为 $|\mathcal{F}|=n$，说明上述上界是紧的。

*证明*：令 $M$ 为集合族 $\mathcal{F}$ 的 $n\times|\mathcal{F}|$ 关联矩阵，其列对应于 $\mathcal{F}$ 中集合的示性向量。我们在域 $\mathbb{F}_2$ 上考察 Gram 矩阵 $M^{\mathsf T}M$。

$\mathcal{F}$ 的组合条件转化为 $M^{\mathsf T}M$ 在 $\mathbb{F}_2$ 中的矩阵元满足下列性质：

- **对角元**：对任意 $A\in\mathcal{F}$，

$$
(M^{\mathsf T}M)_{A,A}=|A\cap A|=|A|\equiv1\pmod2.
$$

- **非对角元**：对互异的 $A,B\in\mathcal{F}$，

$$
(M^{\mathsf T}M)_{A,B}=|A\cap B|\equiv0\pmod2.
$$

因此，在 $\mathbb{F}_2$ 上，矩阵 $M^{\mathsf T}M$ 是 $|\mathcal{F}|$ 阶单位矩阵：

$$
M^{\mathsf T}M=I_{|\mathcal{F}|}\quad(\text{在 }\mathbb{F}_2\text{ 上}).
$$

由于单位矩阵 $I_{|\mathcal{F}|}$ 非奇异，其秩等于维数，即 $\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M)=|\mathcal{F}|$。由线性代数不等式 $\operatorname{rank}(AB)\leqslant\min(\operatorname{rank}(A),\operatorname{rank}(B))$，得到

$$
|\mathcal{F}|=\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M)
\leqslant\operatorname{rank}_{\mathbb{F}_2}(M).
$$

因为 $M$ 是 $n\times|\mathcal{F}|$ 矩阵，其秩至多为行数：$\operatorname{rank}_{\mathbb{F}_2}(M)\leqslant n$。合并以上不等式即得所需结论：

$$
|\mathcal{F}|\leqslant n.
$$

$\square$

# 第 9 讲（续）

## 9.4 Even-Odd Town Problem

**定理 9.10（Even-Odd Town）**：设 $\mathcal{F}\subseteq2^{[n]}$ 是满足下列条件的子集族：

1. 对所有 $A\in\mathcal{F}$，$|A|$ 是偶数。
2. 对所有互异的 $A,B\in\mathcal{F}$，$|A\cap B|$ 是奇数。

则若 $n$ 是奇数，$|\mathcal{F}|\leqslant n$；若 $n$ 是偶数，$|\mathcal{F}|\leqslant n-1$。

**例 9.11**：用以下构造说明这些界可取到：

1. 对任意 $n\geqslant2$，考虑一个加入固定元素的“星形”集合族：

$$
\mathcal{F}=\bigl\{\{1,2\},\{1,3\},\ldots,\{1,n\}\bigr\}.
$$

这里 $|A|=2$（偶数），且 $|A\cap B|=|\{1\}|=1$（奇数）。集合族大小为 $|\mathcal{F}|=n-1$。这说明当 $n$ 为偶数时，此界是紧的。

2. 当 $n$ 为奇数时，考虑所有单元素集的补集：

$$
\mathcal{F}=\{[n]\setminus\{i\}:i\in[n]\}.
$$

由于 $n$ 为奇数，$|A|=n-1$ 为偶数。对互异的 $i,j$，交集大小为 $n-2$，是奇数。集合族大小为 $|\mathcal{F}|=n$。这说明当 $n$ 为奇数时，此界是紧的。

*证明*：令 $m=|\mathcal{F}|$，令 $M$ 为 $\mathcal{F}$ 的 $n\times m$ 关联矩阵。我们在域 $\mathbb{F}_2$ 上工作。

首先，给出 $M$ 的秩的上界。令 $\mathbf{1}\in\mathbb{F}_2^n$ 为全 $1$ 向量。考虑乘积 $M^{\mathsf T}\mathbf{1}$：

$$
(M^{\mathsf T}\mathbf{1})_A
=\sum_{i=1}^{n}M_{i,A}
=|A|\equiv0\pmod2.
$$

因此，$\mathbf{1}$ 属于 $M^{\mathsf T}$ 的零空间（也就是 $M$ 的左零空间）。由于该零空间含有非零向量，$M$ 的行线性相关。因此

$$
\operatorname{rank}_{\mathbb{F}_2}(M)\leqslant n-1.\tag{1}
$$

接下来考察 Gram 矩阵 $M^{\mathsf T}M$。由 $\mathcal{F}$ 的条件，

$$
(M^{\mathsf T}M)_{A,B}=|A\cap B|\equiv
\begin{cases}
0,&A=B,\\
1,&A\neq B
\end{cases}
\pmod2.
$$

所以 $M^{\mathsf T}M=J-I$，其中 $J$ 是 $m\times m$ 全 $1$ 矩阵，$I$ 是单位矩阵。我们在 $\mathbb{F}_2$ 上计算 $J-I$ 的秩：

- **情形 1：$m$ 为偶数。** $J-I$ 的行和为 $m-1\equiv1\pmod2$。由于行和非零，全 $1$ 向量不在其核中。事实上，$J-I$ 在 $\mathbb{F}_2$ 上非奇异，因此

$$
\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M)=m.
$$

- **情形 2：$m$ 为奇数。** 行和为 $m-1\equiv0\pmod2$。所有行之和为零向量。其 $(m-1)\times(m-1)$ 阶子矩阵属于“偶数情形”的类型，且满秩。因此

$$
\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M)=m-1.
$$

合并两种情形，得到 $\operatorname{rank}_{\mathbb{F}_2}(M^{\mathsf T}M)=m-[m\text{ 为奇数}]$。最后利用不等式 $\operatorname{rank}(M^{\mathsf T}M)\leqslant\operatorname{rank}(M)$ 以及 (1)，有

$$
m-[m\text{ 为奇数}]\leqslant n-1.
$$

根据 $n$ 的奇偶性分析此不等式：

- 若 $n$ 为偶数，则 $n-1$ 为奇数。
  - 若 $m$ 为偶数，则 $m\leqslant n-1$。由于 $m$ 为偶数而 $n-1$ 为奇数，$m\leqslant n-2<n-1$。
  - 若 $m$ 为奇数，则 $m-1\leqslant n-1$，故 $m\leqslant n$。但若 $m=n$，这与 $n$ 为偶数而 $m$ 为奇数矛盾。因此 $m\leqslant n-1$。
  - 所以当 $n$ 为偶数时，最紧的整数上界为 $m\leqslant n-1$。
- 若 $n$ 为奇数，则 $n-1$ 为偶数。
  - 若 $m$ 为偶数，则 $m\leqslant n-1$。
  - 若 $m$ 为奇数，则 $m-1\leqslant n-1$，故 $m\leqslant n$。
  - 因此当 $n$ 为奇数时，$m=n$ 是可能的。

这就证明了定理结论。$\square$

## 9.5 Even Town Problem

**定理 9.12（Even Town）**：设 $\mathcal{F}\subseteq2^{[n]}$ 是满足对所有 $A,B\in\mathcal{F}$，$|A\cap B|$ 为偶数的集合族，则

$$
|\mathcal{F}|\leqslant2^{\lfloor n/2\rfloor}.
$$

**例 9.13**：构造一个达到此界的集合族。将 $[n]$ 划分为 $k=\lfloor n/2\rfloor$ 个互不相交的二元集：

$$
P_1=\{1,2\},\quad P_2=\{3,4\},\quad\ldots,\quad P_k=\{2k-1,2k\}.
$$

令 $\mathcal{F}$ 为这些二元集的所有可能并组成的集合族。也就是说，$\mathcal{F}$ 与 $\{P_1,\ldots,P_k\}$ 的幂集同构。

对任意 $A\in\mathcal{F}$，$A$ 都是互不相交二元集的并，因此 $|A|$ 为偶数。同理，$\mathcal{F}$ 中任意两个集合的交也是这些二元集中的若干个之并，所以 $|A\cap B|$ 为偶数。该集合族的大小为

$$
|\mathcal{F}|=2^k=2^{\lfloor n/2\rfloor}.
$$

*证明*：使用 $\mathbb{F}_2$ 上的线性代数方法。令 $v_A\in\mathbb{F}_2^n$ 表示集合 $A$ 的示性向量。条件 $|A\cap B|$ 为偶数对应于向量正交：

$$
v_A\cdot v_B=|A\cap B|\equiv0\pmod2.
$$

令 $S=\operatorname{span}_{\mathbb{F}_2}\{v_A:A\in\mathcal{F}\}$，即由该集合族张成的子空间。由线性性，正交条件推广到整个子空间：

$$
u\cdot v=0\quad\text{对所有 }u,v\in S.
$$

这意味着 $S$ 是各向同性子空间（isotropic），即 $S\subseteq S^{\perp}$。

令 $d=\dim_{\mathbb{F}_2}S$。由于 $\mathcal{F}\subseteq S$，有 $|\mathcal{F}|\leqslant|S|=2^d$。只需证明 $d\leqslant n/2$。

令 $\{v_1,\ldots,v_d\}$ 是 $S$ 的一组基。将它扩充为整个空间 $\mathbb{F}_2^n$ 的一组基 $\{v_1,\ldots,v_n\}$。令 $N$ 为以这些向量为列的 $n\times n$ 矩阵。由于 $N$ 可逆，$N^{\mathsf T}N$ 也可逆，且秩为 $n$。

矩阵 $N^{\mathsf T}N$ 记录基向量之间的内积：$(N^{\mathsf T}N)_{ij}=v_i\cdot v_j$。由于前 $d$ 个向量构成各向同性子空间 $S$ 的一组基，左上角的 $d\times d$ 子块为零：

$$
N^{\mathsf T}N=
\begin{pmatrix}
0_{d\times d}&B\\
B^{\mathsf T}&D
\end{pmatrix}.
$$

用列块秩之和估计 $N^{\mathsf T}N$ 的秩：

$$
n=\operatorname{rank}(N^{\mathsf T}N)
\leqslant
\operatorname{rank}\begin{pmatrix}0\\B^{\mathsf T}\end{pmatrix}
+\operatorname{rank}\begin{pmatrix}B\\D\end{pmatrix}.
$$

- 第一块 $\begin{pmatrix}0\\B^{\mathsf T}\end{pmatrix}$ 的大小为 $n\times d$。但前 $d$ 行全为零，因此非零项只可能出现在最后 $n-d$ 行中，其秩至多为 $n-d$。
- 第二块 $\begin{pmatrix}B\\D\end{pmatrix}$ 的大小为 $n\times(n-d)$。其秩至多为列数，故至多为 $n-d$。

合并以上估计：

$$
n\leqslant(n-d)+(n-d)=2n-2d
\quad\Longrightarrow\quad
2d\leqslant n
\quad\Longrightarrow\quad
d\leqslant\lfloor n/2\rfloor.
$$

因此 $|\mathcal{F}|\leqslant2^d\leqslant2^{\lfloor n/2\rfloor}$。$\square$

## 9.6 相交族

**定义 9.14**：若集合族 $\mathcal{F}\subseteq2^{[n]}$ 满足对所有 $A,B\in\mathcal{F}$，$A\cap B\neq\varnothing$，则称 $\mathcal{F}$ 为相交族。

设 $\mathcal{F}$ 是 $[n]$ 的子集族。采用下列记号：

- **补集**：$\overline{A}:=[n]\setminus A$。
- **含 $i$ 的子族**：$\mathcal{F}_i:=\{A\in\mathcal{F}:i\in A\}$。
- **不含 $i$ 的子族**：$\mathcal{F}_{\overline{i}}:=\{A\in\mathcal{F}:i\notin A\}$。
- **在集合 $X$ 上的迹**：$\mathcal{F}|_X:=\{A\cap X:A\in\mathcal{F}\}$。

我们先考察幂集 $2^{[n]}$ 中的相交族。

**命题 9.15**：设 $\mathcal{F}\subseteq2^{[n]}$ 是相交族，则 $|\mathcal{F}|\leqslant2^{n-1}$。

*证明*：证明基于配对论证。将幂集 $2^{[n]}$ 划分成 $2^{n-1}$ 对互补集合：

$$
\mathcal{P}=\bigl\{\{A,\overline{A}\}:A\subseteq[n]\bigr\}.
$$

对任意一对 $\{A,\overline{A}\}$，集合族 $\mathcal{F}$ 至多包含其中一个，因为 $A\cap\overline{A}=\varnothing$。因此

$$
|\mathcal{F}|\leqslant\frac{|2^{[n]}|}{2}=2^{n-1}.
$$

$\square$

**例 9.16**：下面给出达到最大规模 $2^{n-1}$ 的相交族例子：

1. **星形族**：所有包含固定元素 $i\in[n]$ 的子集所成的集合族：

$$
\mathrm{Star}_i:=\{S\subseteq[n]:i\in S\}.
$$

显然，$|\mathrm{Star}_i|=2^{n-1}$。

2. **Majority family（$n$ 为奇数时）**：所有大小严格大于 $n/2$ 的子集组成的集合族：

$$
\mathcal{F}:=\{A\subseteq[n]:|A|>n/2\}.
$$

若 $A,B\in\mathcal{F}$，则 $|A|+|B|>n$。由容斥原理，$|A\cap B|=|A|+|B|-|A\cup B|>n-n=0$。因此 $\mathcal{F}$ 是相交族。由于 $\binom{n}{k}=\binom{n}{n-k}$，该族恰好包含 $[n]$ 的一半子集。

**命题 9.17**：$2^{[n]}$ 中每个极大相交族的大小都是 $2^{n-1}$。

*证明*：设 $\mathcal{F}$ 是极大相交族。

1. **向上封闭**：先证明若 $A\in\mathcal{F}$ 且 $A\subseteq B$，则 $B\in\mathcal{F}$。由于 $A$ 与 $\mathcal{F}$ 中每个集合都相交，且 $A\subseteq B$，$B$ 也必与 $\mathcal{F}$ 中每个集合相交。由 $\mathcal{F}$ 的极大性，必有 $B\in\mathcal{F}$。
2. **自对偶**：我们断言对每个 $A\subseteq[n]$，$A$ 与 $\overline{A}$ 中恰有一个属于 $\mathcal{F}$。我们知道 $\mathcal{F}$ 不可能同时包含二者。反设 $A$ 和 $\overline{A}$ 都不属于 $\mathcal{F}$。由于 $\mathcal{F}$ 极大且 $A\notin\mathcal{F}$，将 $A$ 加入集合族必破坏相交性质。因此存在 $B\in\mathcal{F}$ 使得 $A\cap B=\varnothing$，从而 $B\subseteq\overline{A}$。由于 $\mathcal{F}$ 向上封闭且 $B\in\mathcal{F}$，必有 $\overline{A}\in\mathcal{F}$，这与假设矛盾。

因此，$\mathcal{F}$ 在每一对互补集合 $\{S,\overline{S}\}$ 中恰好包含一个集合，故 $|\mathcal{F}|=2^{n-1}$。$\square$

经典 Erdős–Ko–Rado（EKR）定理讨论限制在 $\binom{[n]}{k}$（所有含 $k$ 个元素的子集组成的集合）中的相交族。

**定理 9.18（Erdős–Ko–Rado，1938/1961）**：设 $n,k$ 为整数，且 $\mathcal{F}\subseteq\binom{[n]}{k}$ 是相交族。

- 若 $n<2k$，任意两个含 $k$ 个元素的集合都必相交。因此 $\mathcal{F}=\binom{[n]}{k}$ 是唯一的极值结构。
- 若 $n=2k$，则 $|\mathcal{F}|\leqslant\dfrac12\binom{n}{k}=\binom{n-1}{k-1}$。

  当且仅当 $\mathcal{F}$ 在每一对互补集合 $\{A,\overline{A}\}$ 中恰好包含一个集合时，$\mathcal{F}$ 是极值族。
- 若 $n>2k$，则 $|\mathcal{F}|\leqslant\binom{n-1}{k-1}$。极值结构为星形族：对某个 $i\in[n]$，

$$
\mathcal{F}=\left\{A\in\binom{[n]}{k}:i\in A\right\}.
$$

*证明*：我们使用 Katona’s Cycle Method（1972）。令 $S_n$ 为原文所称 cyclic permutations of $[n]$ 的集合，即将 $[n]$ 的元素按圆周排列并将旋转视为同一对象。这样的对象有 $(n-1)!$ 个。对每个 cyclic permutation $\pi$，令 $\mathcal{C}_{\pi}$ 表示沿 $\pi$ 的所有 $k$-interval（连续的 $k$ 个元素）组成的集合。注意 $|\mathcal{C}_{\pi}|=n$。

**断言（Circle Lemma）**：若 $n>2k$，则 $\mathcal{C}_{\pi}$ 的任意相交子族大小至多为 $k$。

*断言的证明*：取一个区间 $I\in\mathcal{F}\cap\mathcal{C}_{\pi}$。族中其他任何区间都必须与 $I$ 相交。由于 $n>2k$，与 $I$ 相交的区间可分为与 $I$ 的“左侧”相交的区间和与其“右侧”相交的区间。可以证明，为了保持两两相交，至多还能选取 $k-1$ 个其他区间。因此 $|\mathcal{F}\cap\mathcal{C}_{\pi}|\leqslant k$。

现在用两种方式计算这样的配对 $(\pi,A)$ 的个数：$A\in\mathcal{F}$ 且 $A$ 是 $\pi$ 中的区间（即 $A\in\mathcal{C}_{\pi}$）。

1. **对 cyclic permutations 求和**：对每个 cyclic permutation $\pi$，属于该族且在 $\pi$ 中作为 $k$-interval 出现的集合至多有 $k$ 个（由上述断言）。由于这类对象共有 $(n-1)!$ 个，

$$
\sum_{\pi}|\mathcal{F}\cap\mathcal{C}_{\pi}|\leqslant(n-1)!\cdot k.
$$

2. **对集合求和**：固定 $A\in\mathcal{F}$，有多少个 cyclic permutations 使 $A$ 成为一个 $k$-interval？$A$ 中元素必须连续排列（有 $k!$ 种排法），而 $[n]\setminus A$ 中元素也必须连续排列（有 $(n-k)!$ 种排法）。注意循环位置相对于该结构是固定的。因此，每个 $A$ 在 $k!(n-k)!$ 个 cyclic permutations 中是一个 $k$-interval，故

$$
\sum_{A\in\mathcal{F}}\#\{\pi:A\in\mathcal{C}_{\pi}\}
=|\mathcal{F}|\cdot k!(n-k)!.
$$

令两种计数相等，得到

$$
|\mathcal{F}|\cdot k!(n-k)!\leqslant(n-1)!\cdot k.
$$

解出 $|\mathcal{F}|$：

$$
|\mathcal{F}|
\leqslant\frac{k\cdot(n-1)!}{k!(n-k)!}
=\frac{(n-1)!}{(k-1)!(n-k)!}
=\binom{n-1}{k-1}.
$$

$\square$
