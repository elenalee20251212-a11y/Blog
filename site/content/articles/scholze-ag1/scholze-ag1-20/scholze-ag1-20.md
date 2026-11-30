---
title: "代数几何 I 20：正规概形与曲线"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-20
category: mathematics/algebraic-geometry/scholze-ag1
order: 20
---

# 20. 正规概形与曲线（2017-01-10）

本讲先讨论目前为止见过的各种定义。我们知道什么是概形，也知道一些拓扑性质、整体性质、局部性质与有限性性质。在代数几何中，不断制造更多定义是一个没有尽头的故事；但问题在于，我们需要这么多词，才能得到真正想研究的例子与对象。今天要定义的是正规概形；当概形的维数小于等于 $1$ 时，这等价于光滑概形。

**命题 20.1**：设 $X$ 是域 $k$ 上的有限型零维概形，则存在有限维 $k$-代数 $A$，使

$$
X=\operatorname{Spec}A。
$$

反过来，如果 $A$ 是有限维 $k$-代数，则 $X=\operatorname{Spec}A$ 是 $k$ 上的有限型零维概形。

为了处理这个命题，我们先使用一些关于 Noether 拓扑空间的更一般事实。

**引理 20.2**：如果 $T$ 是 Noether 拓扑空间，则 $T$ 是有限个不可约闭子空间的并，即存在

$$
T=\bigcup_{i=1}^nT_i，
$$

其中 $T_i\subseteq T$ 是不可约闭子空间。

*证明*：反设不然，令 $\Phi$ 为所有违反引理陈述的闭子空间 $Z\subseteq T$ 组成的集合。由于 $T$ 是 Noether 的，$\Phi$ 有一个极小元；否则会有 $\Phi$ 中的无限严格下降链，这与 $T$ 是 Noether 的矛盾。

这意味着 $Z$ 不是不可约的，因此

$$
Z=Z_1\cup Z_2，
$$

其中 $Z_i\subsetneq Z$ 是非空真闭子空间。于是 $Z_i\notin\Phi$，因为这将与 $Z$ 的极小性矛盾；因此每个 $Z_i$ 都是有限个不可约闭子集的并。于是 $Z$ 可以写成有限个不可约闭子集 $Z_{i,j}$ 的并，这说明 $Z\notin\Phi$，矛盾。

**引理 20.3**：设 $T$ 是 Noether 谱拓扑空间，且

$$
d=\dim T<\infty。
$$

则

$$
T=\bigcup_{i=1}^nT_i，
$$

其中 $T_i\subseteq T$ 是两两不同的闭不可约子集，可以写成

$$
T_i=\overline{\{\eta_i\}}，
$$

其中 $\eta_i\in T_i$ 是 $T_i$ 的唯一泛点。此外，如果 $T_i\ne T_j$，则

$$
\dim(T_i\cap T_j)<d。
$$

**例 20.4**：考察 $d=0$ 的情形。此时 $T$ 没有专化，所以

$$
T_i=\{\eta_i\}=\overline{\{\eta_i\}}，
$$

于是 $T=\bigcup_{i=1}^nT_i$ 是一个有限离散空间。

**例 20.5**：当 $d=1$ 时，$T$ 可能是有限条曲线与有限个点的集合，并且两条曲线总是在有限个点处相交，这比曲线低一维。

*引理 20.3 的证明*：真正需要证明的只有 $\dim(T_i\cap T_j)<d$。令

$$
x_0\prec\cdots\prec x_m
$$

是 $T_i\cap T_j$ 中的一条一般化链，则 $x_m\in T_i\cap T_j\subseteq T_i,T_j$。我们必有 $T_i\cap T_j\ne T_i$ 或 $T_i\cap T_j\ne T_j$；不妨设 $T_i\cap T_j\ne T_i$。于是 $\eta_i\notin T_i\cap T_j$，而在 $T_i$ 中有 $x_m\prec\eta_i$，从而在 $T$ 中得到一条新的链

$$
x_0\prec\cdots\prec x_m\prec\eta_i，
$$

它不能出现在 $T_i\cap T_j$ 中。因此 $m+1\leq d$，即对所有长度为 $m$ 的一般化链都有 $m<d$。

看一下这两个引理的一个快速推论。

**推论 20.6**：类似于 $\{\sin x=y\}\cap\{y=0\}$ 的对象不可能出现在代数几何中。

这个愚蠢的推论只是提醒我们，代数几何中有非常严格的有限性条件，而实分析与数学的其他领域中没有这样的条件。现在可以分类域 $k$ 上的有限型零维概形。

*命题 20.1 的证明*：注意，我们的概形 $X$ 的底层空间是一个维数为 $0$ 的 Noether 谱拓扑空间，因此 $|X|$ 只是有限个点的集合。写成

$$
X=\bigcup_{i=1}^nX_i，\qquad |X_i|=\{*\}。
$$

于是所有 $X_i=\operatorname{Spec}A_i$ 都是仿射的，并且

$$
\coprod_{i=1}^nX_i=\operatorname{Spec}\left(\prod_{i=1}^nA_i\right)，
$$

所以 $X=\operatorname{Spec}A$ 是仿射的。Noether 规范化给出一个有限单射

$$
k[x_1,\ldots,x_n]\hookrightarrow A。
$$

由定理 14.1，这意味着

$$
0=\dim X=\dim\operatorname{Spec}A=n。
$$

因此有一个有限映射 $k\to A$，所以 $A$ 是有限维的 $k$-向量空间，即有限维 $k$-代数。

反过来，如果 $A$ 是任意有限维 $k$-代数，则它显然是有限生成的 $k$-代数，并且

$$
A=\prod_{i=1}^nA_i，
$$

其中 $A_i$ 是局部 Artin 环。这意味着

$$
\operatorname{Spec}A=\coprod_{i=1}^n\operatorname{Spec}A_i，
$$

其中 $\operatorname{Spec}A_i$ 是一族点。

**推论 20.7**：如果 $X$ 如命题 20.1 所述，并且 $X$ 连通、约化，则

$$
X=\operatorname{Spec}k'
$$

其中 $k'/k$ 是有限域扩张。

*证明*：$X$ 连通意味着 $X=\operatorname{Spec}A$，其中 $A$ 是局部 Artin 环；$X$ 约化意味着 $A$ 是约化的。但约化 Artin 环是一个域。

**备注 20.8**：Peter 认为，如何分类所有可能的非约化结构（例如命题 20.1 中的结构）目前仍未被理解。如果 $k$ 是代数闭域，且 $A$ 是有限维的局部 Artin $k$-代数，那么

$$
\dim_kA=2\Longrightarrow A\cong k[x]/(x^2)，
$$

而

$$
\dim_kA=3\Longrightarrow A\cong k[x]/(x^3)\quad\text{或}\quad A\cong k[x,y]/(x^2,xy,y^2)，
$$

但这些计算会越来越困难。当 $k$ 不是代数闭域时，这是一个真正困难的问题。

下面假设 $\dim X=1$，并且本讲剩余部分始终假设 $X$ 在某个域 $k$ 上有限型。还假设 $X$ 是约化的，否则分类问题仍然是开放问题。一般而言，有

$$
X_{\mathrm{red}}\subseteq X，
$$

并且 $X$ 上的问题常常可以约化到 $X_{\mathrm{red}}$ 上，因此这个假设并不会造成太大损失。

我们已经看到

$$
X=\bigcup_{i=1}^nX_i，
$$

其中 $X_i\subseteq X$ 是不可约闭子集，赋予约化闭子概形结构，并且 $\dim X_i\leq1$；若 $X_i\ne X_j$，则

$$
\dim(X_i\cap X_j)=0。
$$

以这种方式，可以在某种意义上由不可约约化的一维 $X_i$ 与零维概形构造一般的 $X$。从现在开始，进一步假设 $X$ 也是不可约的，因此 $X$ 还是整概形（回忆定义 8.1、定义 14.9 与命题 14.10）。

**定义 20.9**：设 $k$ 是一个域。$k$ 上的曲线是一个在 $k$ 上有限型的约化、不可约一维概形 $C$。

仍然有许多奇异曲线，例如结点三次曲线与尖点三次曲线。如果考虑这些奇点，分类曲线基本上是不可能的，因此还需要另一个定义来得到我们想要的对象。这里本来想说光滑，但我们目前只处理“曲线”，所以定义正规性就足够了。

**定义 20.10**：如果对每个 $x\in X$，局部环 $\mathcal O_{X,x}$ 都是正规整环，则称概形 $X$ 是正规的。

回忆，整环 $A$ 是正规的，是指它在

$$
K=\operatorname{Frac}(A)
$$

中整闭；也就是说，如果 $x\in K$ 满足对某个 $a_i\in A$ 有

$$
x^n+a_{n-1}x^{n-1}+\cdots+a_0=0，
$$

则 $x\in A$。

**例 20.11（非例）**：令

$$
A=k[x,y]/(y^2-x^3)，
$$

这是尖点三次曲线。断言 $A$ 不是正规的。

将 $A$ 嵌入 $k[t]$，令 $x\mapsto t^2$、$y\mapsto t^3$。于是 $A$ 被识别为 $k[t]$ 中形如

$$
f=\sum_{i=0}^nr_it^i，\qquad r_i\in k，\quad r_1=0
$$

的元素组成的子环。特别地，由于它嵌入 $k[t]$，$A$ 是整环；并且

$$
t=y/x\in K=\operatorname{Frac}(A)=\operatorname{Frac}(k[t])，
$$

且 $t$ 满足方程

$$
t^2-x=0。
$$

但 $t\notin A$，所以 $A$ 不是正规的。

正规性条件确实排除了我们不喜欢的一些例子。现在看正规概形的一些性质。

**命题 20.12**：如果 $X$ 是正规的，则 $X$ 是约化的。如果 $X$ 是整概形，则 $X$ 正规，当且仅当对所有开仿射子集 $U=\operatorname{Spec}A\subseteq X$，$A$ 都是正规整环。

回忆，$X$ 是整的，是指它约化且不可约。因此由命题的第一部分，只需假设 $X$ 不可约，就能推出所有开集 $U=\operatorname{Spec}A\subseteq X$ 中的 $A$ 都是正规整环。

**备注 20.13**：如果 $X$ 正规但不可约，则可能存在某个 $U=\operatorname{Spec}A\subseteq X$，使 $A$ 不是整环，例如对某个域 $k$，

$$
X=\operatorname{Spec}k\amalg\operatorname{Spec}k=\operatorname{Spec}(k\times k)。
$$

正规性的定义被设计成一个局部性质。可以证明，如果 $X$ 是 Noether 且正规，则

$$
X=\bigcup_{i=1}^nX_i，
$$

其中 $X_i$ 是不可约、正规且 Noether 的概形。

*命题 20.12 的证明*：首先，对每个 $x\in X$，$\mathcal O_{X,x}$ 约化这一事实说明，对所有开集 $U=\operatorname{Spec}A\subseteq X$，有单射

$$
A\hookrightarrow\prod_{x\in U}\mathcal O_{X,x}。
$$

右侧是约化的，因此 $A$ 也是约化的。[^33]

现在令 $X$ 是整正规概形。对所有开集 $U=\operatorname{Spec}A\subseteq X$，$A$ 是整环，令 $K=\operatorname{Frac}(A)$。对所有 $x\in U$，有

$$
\mathcal O_{X,x}=A_{\mathfrak p_x}
$$

在

$$
\operatorname{Frac}(A_{\mathfrak p_x})=\operatorname{Frac}(A)=K
$$

中整闭。假设 $f\in K$ 在 $A$ 上整，则对所有 $x\in U$，$f$ 在 $A_{\mathfrak p_x}$ 上整，因此 $f\in A_{\mathfrak p_x}$。这具体意味着，存在 $g\notin\mathfrak p_x$，使

$$
f\in A[g^{-1}]，
$$

因为 $A_{\mathfrak p_x}$ 是这些局部化的直接极限。因此 $f$ 在 $U$ 上局部地定义了一个 $\mathcal O_X$ 的截面。这些截面粘合为 $\mathcal O_X(U)=A$ 的一个截面，从而 $f\in A$。

反过来，只需证明：如果 $A$ 是正规整环，$\mathfrak p\subseteq A$ 是素理想，则 $A_{\mathfrak p}$ 是正规整环。这来自交换代数中的一般结论，即局部化保持正规性（引理 20.14）。

**引理 20.14**：设 $A$ 是正规整环，$K=\operatorname{Frac}(A)$，$S\subseteq A$ 是乘法封闭子集，则

$$
A[S^{-1}]
$$

是正规整环。

*证明*：有包含映射

$$
A[S^{-1}]\hookrightarrow K，
$$

所以 $A[S^{-1}]$ 是整环。假设 $f\in K$ 在 $A[S^{-1}]$ 上整，于是

$$
f^n+\frac{a_{n-1}}{s_{n-1}}f^{n-1}+\cdots+\frac{a_0}{s_0}=0，
$$

其中 $a_i\in A$、$s_i\in S$。令

$$
s=\prod_is_i，
$$

并将上面的方程乘以 $s^n$，得到

$$
(fs)^n+\frac{s^na_{n-1}}{s_{n-1}}f^{n-1}+\cdots+\frac{s^na_0}{s_0}=0。
$$

也可以将其写成关于 $fs$ 的整方程，其所有系数都属于 $A$。因此 $fs$ 在 $A$ 上整，而 $A$ 正规，所以 $fs\in A$。于是

$$
f=\frac{fs}{s}\in A[S^{-1}]。
$$

[^33]: 概形约化，当且仅当对所有 $x\in X$，茎 $\mathcal O_{X,x}$ 都是约化的。
