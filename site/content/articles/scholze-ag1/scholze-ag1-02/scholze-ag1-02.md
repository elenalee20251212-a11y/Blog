---
title: "代数几何 I 2：仿射概形"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-02
category: mathematics/algebraic-geometry/scholze-ag1
order: 2
---

# 2. 仿射概形（2016-10-20）

回忆上一讲，对于一个闭子集 $V\subseteq\mathbb A^n(k)$，我们有 $V$ 上的函数代数，记为 $\mathcal O(V)$。令 $\operatorname{Map}(V,k)$ 为所有集合映射 $V\to k$ 的集合，我们可以利用 $k$ 中的逐点加法与乘法把它变成一个环。那么 $\mathcal O(V)$ 有如下等价描述：

$$
\mathcal O(V)=\operatorname{im}\bigl(k[X_1,\ldots,X_n]\longrightarrow\operatorname{Map}(V,k)\bigr)，
$$

其中我们把 $\mathbb A^n(k)$ 上的多项式包含到所有集合函数 $V\to k$ 组成的环中。类似地，我们也可以把 $V(\mathfrak a)$ 重写为

$$
V(\mathfrak a)=\operatorname{Hom}_{k\text{-alg}}(A,k)，
$$

其中 $A=k[X_1,\ldots,X_n]/\mathfrak a$。我们希望将推论 1.15 推广到一般的环，并且与把仿射代数集的满子范畴包含到这个新的、更一般的范畴中相容。一般的环没有作为其底层对象的域 $k$。

我们当然可以现在开始讨论一般的代数簇，但由于我们希望处理概形，似乎先定义仿射概形，再进入一般概形，会更有效率。

**约定**：除非另有说明，今后所有环都取为交换含幺环，所有映射都取为环同态。

**定义 2.1**：设 $A$ 是一个环，则 $\operatorname{Spec}A$ 定义为所有环同态 $A\to K$ 的集合，其中 $K$ 是某个域；如果存在如下交换图表，就把映射 $A\to K$ 与 $A\to K'$ 视为相同：

```tikz {embedFontCss=true}
\begin{tikzcd}
& K' \\
A \arrow[ur] \arrow[r] & K \arrow[u]
\end{tikzcd}
```

这是一个相当范畴化的定义；事实上，我们可以将它改写为

$$
\operatorname{Spec}A=\mathop{\operatorname{colim}}_{K\in\mathbf{Fld}}\operatorname{Hom}_{\mathbf{Rng}}(A,K)，
$$

其中 $\mathbf{Fld}$ 是域范畴，$\mathbf{Rng}$ 是环范畴。不过这里有一个问题：$\operatorname{Spec}A$ 未必是一个集合。但我们现在将通过另一个定义来解决这个问题。

**命题 2.2**：映射

$$
\operatorname{Spec}A\longrightarrow\{A\text{ 中的素理想}\}，
$$

由 $(f:A\to K)\mapsto\ker(f)$ 定义，是一个良定义的双射。

*证明*：若 $f:A\to K$ 是一个映射，其中 $K$ 是域，则 $\ker(f)$ 是 $A$ 中的真理想。如果 $xy\in\ker(f)$，则

$$
0=f(xy)=f(x)f(y)，
$$

这意味着 $x$ 或 $y$ 属于 $\ker(f)$，因为 $K$ 是域（因而是整环）。所以 $\ker(f)$ 是素理想。

如果有交换图表

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
& K' \\
A \arrow[ur,"f'" description] \arrow[r,"f"'] & K \arrow[u]
\end{tikzcd}
```

则映射 $K\to K'$ 是单射，因此 $\ker(f)=\ker(f')$，这说明我们的映射是良定义的。

为了检验双射性，我们将构造逆映射；在这个过程中，也会为每个等价类构造一个特选代表。若 $\mathfrak p\subseteq A$ 是一个素理想，则 $A/\mathfrak p$ 是整环，因此存在包含

$$
A/\mathfrak p\hookrightarrow\operatorname{Frac}(A/\mathfrak p)=:k(\mathfrak p)
$$

它把 $A/\mathfrak p$ 映入一个域。于是有复合映射

$$
f_{\mathfrak p}:A\longrightarrow A/\mathfrak p\hookrightarrow k(\mathfrak p)，
$$

我们把它定义为 $f_{\mathfrak p}$。这是一个到域的映射，且 $\ker(f_{\mathfrak p})=\mathfrak p$，从而证明了所讨论映射的满射性。

一般地，对任意映射 $f:A\to K$，可以令 $\mathfrak p=\ker(f)$，使该映射经过商环 $A/\mathfrak p$；而映射 $A/\mathfrak p\hookrightarrow K$ 还可以再次经过 $\operatorname{Frac}(A/\mathfrak p)$ 分解。于是有以下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
& K \\
A \arrow[ur,"f"] \arrow[r] \arrow[dr,"f_{\mathfrak p}"'] & A/\mathfrak p \arrow[u] \arrow[d] \\
& \operatorname{Frac}(A/\mathfrak p) \arrow[uu, bend left=45]
\end{tikzcd}
```

这个图表说明 $f_{\mathfrak p}$ 与 $f$ 等价。因此，如果有两个映射 $f:A\to K$ 与 $f':A\to K'$ 满足 $\ker(f)=\ker(f')$，则 $f\sim f'$。

规范代表 $f_{\mathfrak p}:A\to k(\mathfrak p)$ 是给定环 $A$ 中的一个素理想（即 $\operatorname{Spec}A$ 中的一个点）时，自然选择的映入一个域的映射。

**定义 2.3**：

1. 现在把集合 $\operatorname{Spec}A$ 定义为 $A$ 中所有素理想组成的集合，称为环 $A$ 的谱。
2. 对 $x\in\operatorname{Spec}A$，令 $\mathfrak p_x$ 为作为 $x$ 的素理想，则

   $$
   k(x):=k(\mathfrak p_x)=\operatorname{Frac}(A/\mathfrak p_x)
   $$

   称为 $x$ 处的剩余域。
3. 对 $x\in\operatorname{Spec}A$，有一个自然映射 $A\to k(x)$，它把 $g\mapsto g(x)$。换一种说法，我们希望把 $A$ 中的任意元素 $g$ 看作 $\operatorname{Spec}A$ 上的函数，它在 $x\in\operatorname{Spec}A$ 处的值是 $g(x)\in k(x)$。更具体地说，对于每个 $g\in A$，可以将 $x\in\operatorname{Spec}A$ 映到 $g(x)\in k(x)$；这实际上就是把 $g$ 对 $\mathfrak p_x$ 取模，再看作 $A/\mathfrak p_x$ 的分式域中的元素。

**例 2.4**：考察我们所知的最简单的环 $\mathbb Z$，并观察 $\mathbb Z$ 的谱。其元素是所有非零素理想 $(2),(3),(5),(7),\ldots$，以及我们视为泛点的理想 $(0)$；这个泛点任意地接近其他所有点（有了拓扑之后，我们会看到它为什么特殊）。

这些点处的剩余域就是 $\mathbb Z/2,\mathbb Z/3,\mathbb Z/5,\mathbb Z/7,\ldots$ 与 $\mathbb Q$。记住，$\mathbb Z$ 的元素充当 $\operatorname{Spec}\mathbb Z$ 上的函数，因此若 $n\in\mathbb Z$，就有 $n(p)=n\pmod p$。

只要 $k$ 是代数闭域，环的谱与 $k^n$ 的仿射代数子集之间就存在关系。首先需要一个简短的定义。

**定义 2.5**：给定一个环 $A$，定义 $\operatorname{Spec}_{\max}A$ 为 $\operatorname{Spec}A$ 的子集，由 $A$ 的所有极大理想组成。

**命题 2.6**：设 $k$ 是一个代数闭域，$A$ 是一个有限生成的 $k$-代数，即 $A=k[X_1,\ldots,X_n]/\mathfrak a$。则

$$
k^n\supseteq V(\mathfrak a)=\operatorname{Hom}_{k\text{-alg}}(A,k)\longrightarrow\operatorname{Spec}_{\max}A\subseteq\operatorname{Spec}A，
$$

其中将 $f:A\to k$ 送到 $\ker(f)$ 的映射是一个双射。

*证明*：显然，对 $f:A\to k$，有 $\ker(f)$ 是一个极大理想；对于任意极大理想 $\mathfrak m\subseteq A$，我们已经看到（见引理 1.10 的证明）$A/\mathfrak m\cong k$。因此，对于任意极大理想 $\mathfrak m\subseteq A$，都有一个 $k$-代数映射 $A\to A/\mathfrak m\cong k$。直接检查可知，这些映射给出互逆的双射。

**备注 2.7**：研究 $\operatorname{Spec}_{\max}A$ 而不是 $\operatorname{Spec}A$ 似乎很自然，但 $\operatorname{Spec}_{\max}A$ 有一个严重问题：它不具有函子性。考虑包含映射 $\mathbb Z\to\mathbb Q$；我们将看到，所诱导的映射 $\operatorname{Spec}\mathbb Q\to\operatorname{Spec}\mathbb Z$ 只把 $\mathbb Z$ 中的泛点 $(0)$ 识别出来，因为 $\operatorname{Spec}\mathbb Q=\{*\}$ 只是一个点。虽然 $\operatorname{Spec}_{\max}\mathbb Q=\operatorname{Spec}\mathbb Q$，但不存在映入 $\operatorname{Spec}_{\max}\mathbb Z$ 的映射，因为 $\operatorname{Spec}_{\max}\mathbb Z$ 没有泛点，即没有 $(0)$。

现在至少陈述一下为什么 $\operatorname{Spec}(-)$ 是函子的。

**命题 2.8**：给定 $f:A\to B$，则由 $\mathfrak q\mapsto f^{-1}(\mathfrak q)$ 定义的 $\operatorname{Spec}f$ 是一个良定义映射。

*证明*：若 $x,y\in A$ 且 $xy\in f^{-1}(\mathfrak q)$，则

$$
f(x)f(y)=f(xy)\in\mathfrak q，
$$

因此 $f(x)$ 或 $f(y)$ 属于 $\mathfrak q$，从而 $x$ 或 $y$ 属于 $f^{-1}(\mathfrak q)$。所以 $f^{-1}(\mathfrak q)$ 是 $A$ 中的素理想。

**备注 2.9**：对于任意环 $A$，都有一个唯一映射 $\mathbb Z\to A$，所以有一个唯一映射 $\operatorname{Spec}A\to\operatorname{Spec}\mathbb Z$。某种意义上，所有代数几何都生活在 $\operatorname{Spec}\mathbb Z$ 之上；在这里，我们可以开始进行数论与算术代数几何。

我们希望在 $\operatorname{Spec}A$ 上定义一个拓扑，使得当 $A$ 是有限生成的 $k$-代数时，$V(\mathfrak a)$（它带有仿射代数簇的 Zariski 拓扑）具有 $\operatorname{Spec}A$ 的子空间拓扑（由命题 2.6 得到）。

**定义 2.10**：设 $A$ 是一个环，对任意子集 $M\subseteq A$，定义

$$
V(M):=\{\mathfrak p\subseteq A\mid M\subseteq\mathfrak p\}=\left\{x\in\operatorname{Spec}A\mathrel{\middle|}\forall g\in M，g(x)=0\right\}，
$$

称为 $M$ 的零点集。

上面的等式来自我们在命题 2.2 中构造的规范代表。如果 $M\subseteq\mathfrak p$，显然对所有 $x\in M$ 都有 $g(x)=0$，因为 $g(x)$ 的值所在的域已经对 $\mathfrak p$ 取过商。反过来，由于我们在一个域中工作，如果 $g(x)=0$，那么 $g=0$ 在 $A/\mathfrak p$ 中成立，从而 $g\in\mathfrak p$。

**例 2.11**：取 $\operatorname{Spec}\mathbb Z$，注意

$$
V(12)=\{(2),(3)\},\qquad V(64)=\{(2)\},\qquad V(210)=\{(2),(3),(5),(7)\}。
$$

**命题 2.12（定义/命题）**：$\operatorname{Spec}A$ 上存在唯一的拓扑，称为 Zariski 拓扑，其闭集为 $V(M)$。

*证明*：这个证明与命题 1.5 的证明非常相似。

**备注 2.13**：给定环映射 $f:A\to B$，$\operatorname{Spec}f$ 显然是连续映射。这是因为 $\operatorname{Spec}A$ 中闭集 $V(M)$ 的原像恰好是 $\operatorname{Spec}(B)$ 中的 $V(f(M))$。

**备注 2.14**：$\operatorname{Spec}A$ 的拓扑与我们习惯的拓扑不同。例如，不存在一个环 $A$，使得 $\operatorname{Spec}A$ 包含带有子空间拓扑的区间 $[0,1]$。在例 2.4 中，我们注意到 $(0)$ 是一个泛点。所谓泛点，是指所有非空开集都包含 $(0)$。

事实上，给定 $M$ 以及 $n\in M$ 且 $n\ne0$，有 $(0)\notin V(M)$，所以任何非空开集都包含 $(0)$。

类似地，若考虑 $A=k[X]$，其中 $k$ 是代数闭域，则在这种情形下有可数多个点（只要 $k$ 是可数的），以及一个把所有点联系在一起的泛点。因此在拓扑意义下，有

$$
\operatorname{Spec}\mathbb Z\cong\operatorname{Spec}k[X]。
$$

**命题 2.15**：给定一个环 $A$，则 $\operatorname{Spec}A$ 是拟紧的。

注意，我们不简单地说它是紧的，因为不想让人误以为 $\operatorname{Spec}A$ 还是 Hausdorff 的，而紧性通常与 Hausdorff 性相伴出现。

*证明*：这个有限性陈述归根结底只是代数中的一个有限性陈述，即关于多项式的有限性陈述。

设

$$
\operatorname{Spec}A=\bigcup_{i\in I}U_i
$$

是由开集给出的 $\operatorname{Spec}A$ 的一个覆盖，令 $Z_i=\operatorname{Spec}A\setminus U_i=V(M_i)$，则

$$
\varnothing=\bigcap_{i\in I}V(M_i)=V\left(\bigcup_{i\in I}M_i\right)。
$$

令 $\mathfrak a\subseteq A$ 为所有这些 $M_i$ 的并所生成的理想，因此 $V(\mathfrak a)=V(\bigcup_iM_i)$。先假设 $\mathfrak a\ne A$，则存在一个包含 $\mathfrak a$ 的极大理想 $\mathfrak m$；但 $\mathfrak m$ 也是素理想，并且 $\mathfrak m\in V(\mathfrak a)=\varnothing$，矛盾。因此 $\mathfrak a=A$，所以 $1\in\mathfrak a$。这意味着存在 $f_1,\ldots,f_m\in\bigcup_iM_i$ 以及 $g_1,\ldots,g_m\in A$，使

$$
1=f_1g_1+\cdots+f_mg_m。\tag{2.16}
$$

现在可以选取一个有限集 $J\subseteq I$，使得 $f_1,\ldots,f_m\in\bigcup_{j\in J}M_j$。公式 (2.16) 告诉我们，$J$ 中各个 $M_j$ 的并所生成的理想是单位理想，因此

$$
V\left(\bigcup_{j\in J}M_j\right)=V(A)=\varnothing。
$$

于是

$$
\operatorname{Spec}A=\bigcup_{j\in J}U_j。
$$

[^6]: 回忆整环 $A$ 的分式域（或称分数域）$\operatorname{Frac}(A)$：它由形如 $a/b$ 的元素组成，其中 $a,b\in A$ 且 $b\ne0$，再对关系 $a/b\sim a'/b'$（当且仅当 $ab'=a'b$）取商。加法与乘法的定义与有理数的加法、乘法完全相同。
