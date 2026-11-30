---
title: "代数几何 I 3：谱的拓扑性质"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-03
category: mathematics/algebraic-geometry/scholze-ag1
order: 3
---

# 3. $\operatorname{Spec}A$ 的拓扑性质（2016-10-25）

今天从一个命题开始。

**命题 3.1**：设 $M$ 是环 $A$ 的一个子集，令 $\mathfrak a$ 为 $M$ 生成的理想。

1. $V(M)=V(\mathfrak a)=V(\operatorname{rad}(\mathfrak a))$；
2. 商映射诱导的映射

   $$
   \operatorname{Spec}(A/\mathfrak a)\longrightarrow\operatorname{Spec}A
   $$

   是到 $V(\mathfrak a)\subseteq\operatorname{Spec}A$ 上的一个同胚；
3. $\operatorname{Spec}A$ 的闭子集与 $A$ 的根理想一一对应，对应关系为

   $$
   V\longmapsto I(V):=\bigcap_{\mathfrak p\in V}\mathfrak p，
   $$

   逆映射为 $\mathfrak a\mapsto V(\mathfrak a)$。

*证明*：第 1 部分的证明与第一讲类似。对于第 2 部分，我们知道 $A/\mathfrak a$ 的理想对应于包含 $\mathfrak a$ 的 $A$ 的理想，而 $A/\mathfrak a$ 中的素理想对应于包含 $\mathfrak a$ 的 $A$ 中的素理想，这正是 $V(\mathfrak a)$ 的定义。因此我们得到一个连续双射；为了证明它是同胚，只需证明它是闭映射。令 $Z\subseteq\operatorname{Spec}(A/\mathfrak a)$ 是闭集，于是 $Z=V(\mathfrak b')$，其中 $\mathfrak b'\subseteq A/\mathfrak a$ 是某个理想；因此存在一个包含 $\mathfrak a$ 的理想 $\mathfrak b\subseteq A$，并且现在在 $\operatorname{Spec}A$ 中有 $Z=V(\mathfrak b)$。

第 3 部分的证明与 Hilbert 零点定理（定理 1.8）的证明类似。我们有

$$
\operatorname{rad}(\mathfrak a)\subseteq I(V(\mathfrak a))，
$$

现在证明反向包含。取 $f\in I(V(\mathfrak a))$ 且 $f\notin\operatorname{rad}(\mathfrak a)$，令

$$
R=\left(A/\mathfrak a\right)[\overline f^{-1}]，
$$

其中 $\overline f$ 是 $f$ 在 $A/\mathfrak a$ 中的像。显然 $R\ne0$，因为如果 $R=0$，利用 $1=0$ 就会得到 $\overline f^{\,m}=0$，于是 $f^m\in\mathfrak a$，从而 $f\in\operatorname{rad}(\mathfrak a)$，矛盾。

由于 $R\ne0$，有 $\operatorname{Spec}R\ne\varnothing$，因为 $R$ 中存在一个极大理想 $\mathfrak m$，它是 $\operatorname{Spec}R$ 的一个元素。现在取 $x\in\operatorname{Spec}R$ 与 $y\in\operatorname{Spec}A$，则对所有 $g\in\mathfrak a$ 都有 $g(y)=0$，因为有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] \arrow[d] & R \arrow[d] \\
k(y) \arrow[r,equal] & k(x)
\end{tikzcd}
```

这个图表说明 $g(y)$ 可以经过 $R$ 分解，而在 $R$ 中已经将 $\mathfrak a$ 商掉，因此 $g(y)=0$。然而，这与 $f(y)=\overline f(x)\ne0$ 矛盾，因为 $\overline f$ 在 $R$ 中可逆。

这个证明使我们对谱何时为空，以及对 $f\in A$ 而言函数 $f(x)$ 何时对所有 $x\in\operatorname{Spec}A$ 都为零，有了一些认识。

**引理 3.2**：设 $A$ 是一个环，$f\in A$。

1. $\operatorname{Spec}A=\varnothing$ 当且仅当 $A=0$；
2. $f$ 在 $A$ 中可逆，当且仅当对所有 $x\in\operatorname{Spec}A$ 都有 $f(x)\ne0$；
3. $f$ 在 $A$ 中幂零，当且仅当对所有 $x\in\operatorname{Spec}A$ 都有 $f(x)=0$。

*证明*：第 1 部分来自极大理想的存在性。对于第 2 部分，若 $fg=1$，则对所有 $x\in\operatorname{Spec}A$ 都有

$$
f(x)g(x)=1，
$$

因此对所有 $x\in\operatorname{Spec}A$ 都有 $f(x)\ne0$。记住，这些等式发生在剩余域 $k(x)$ 中，而它特别是一个整环。

反过来，如果 $f$ 不可逆，则 $A/(f)$ 不是零环，所以由第 1 部分，$\operatorname{Spec}(A/(f))$ 非空。商映射也诱导出一个非平凡的环映射

$$
\operatorname{Spec}(A/(f))\longrightarrow\operatorname{Spec}A，
$$

并且对 $\operatorname{Spec}(A/(f))$ 中的所有 $x$，我们都有 $f(x)=0$。因此，对 $\operatorname{Spec}A$ 中的每个 $x$ 而言，$f(x)$ 不可能总是非零。

对于第 3 部分，若 $f$ 幂零，则存在某个自然数 $m$ 使 $f^m=0$。这说明对所有 $x\in\operatorname{Spec}A$，有

$$
f(x)^m=f^m(x)=0，
$$

但我们在域 $k(x)$ 上工作，所以对所有 $x\in\operatorname{Spec}A$ 都有 $f(x)=0$。

现在设对所有 $x\in\operatorname{Spec}A$ 都有 $f(x)\ne0$，并且 $f$ 不是幂零元，于是 $A[f^{-1}]\ne0$。现在仿照命题 3.1 第 3 部分的证明进行，而该部分说明

$$
\varnothing\ne\operatorname{Spec}A[f^{-1}]\longrightarrow\operatorname{Spec}A。
$$

由于 $f$ 在 $A[f^{-1}]$ 中可逆，因此对某个 $x\in\operatorname{Spec}A$ 有 $f(x)\ne0$。

既然我们一直在使用局部化，就希望得到一个对应于命题 3.1 第 2 部分的命题；这次它把一个环的特定局部化与 $\operatorname{Spec}A$ 的某个子集联系起来。

**命题 3.3**：给定环 $A$ 与 $f\in A$。

1. 局部化诱导的映射

   $$
   \operatorname{Spec}A[f^{-1}]\longrightarrow\operatorname{Spec}A
   $$

   是一个开嵌入，其像为

   $$
   D(f)=\operatorname{Spec}A\setminus V(f)；
   $$

2. $A$-代数 $A[f^{-1}]$ 是所有满足所诱导的作用映射 $\operatorname{Spec}B\to\operatorname{Spec}A$ 经过 $D(f)$ 分解的 $A$-代数中的初始对象。

**备注 3.4**：关于第 2 部分需要说明，这意味着 $A[f^{-1}]$ 只依赖于 $D(f)$，而不真正依赖于 $f$。因此，如果 $f,g\in A$ 且 $D(f)=D(g)$，那么

$$
A[f^{-1}]=A[g^{-1}]。
$$

*证明*：从交换代数中回忆，$A[f^{-1}]$ 的素理想与 $A$ 中不含 $f$ 的素理想一一对应：将 $A[f^{-1}]$ 中的素理想 $\mathfrak q$ 送到 $\mathfrak q\cap A$（这不是字面意义上的交），并将 $A$ 中的素理想 $\mathfrak p$ 送到 $\mathfrak p[f^{-1}]$。根据定义，后一集合就是 $V(f)$ 的补集，我们将其定义为 $D(f)$。

再次得到一个连续双射，因此还要证明它是闭映射。设 $Z\subseteq\operatorname{Spec}A[f^{-1}]$ 是闭集，则 $Z=V(M)$，其中 $M\subseteq A[f^{-1}]$。将这个生成集写成

$$
M=\left\{\frac{g_i}{f^{n_i}}\mathrel{\middle|}g_i\in A，n_i\in\mathbb N\right\}。
$$

令 $N=\{g_i\}$，即只取 $M$ 中元素的分子组成的 $A$ 的子集，然后考察 $\operatorname{Spec}A$ 中的闭集 $V(N)$。有

$$
V(N)\cap\operatorname{Spec}A[f^{-1}]
=V(\{g_i\})
=V\left(\left\{\frac{g_i}{f^{n_i}}\right\}\right)
=V(M)=Z。
$$

因此我们的双射也是一个同胚。

现在令 $B$ 是某个 $A$-代数，其结构映射为 $\varphi:A\to B$，并且 $\operatorname{Spec}\varphi$ 经过 $D(f)$ 分解；于是 $\varphi(f)$ 在 $\operatorname{Spec}B$ 上处处非零。换言之，对所有 $y\in\operatorname{Spec}B$，有 $\varphi(f)(y)\ne0$。由引理 3.2，我们看到 $\varphi(f)$ 必须在 $B$ 中可逆，因此下图中存在唯一映射 $\ell$：

```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] \arrow[d] & A[f^{-1}] \arrow[d] \arrow[dl,dashed,"\ell"'] \\
B \arrow[r] & B[\varphi(f)^{-1}]
\end{tikzcd}
```

这些 $D(f)$ 的开子集是 $\operatorname{Spec}A$ 拓扑的重要特征。

**定义 3.5**：$\operatorname{Spec}A$ 的一个主开子集，是指形如 $U=D(f)$（其中 $f\in A$）的开子集 $U\subseteq\operatorname{Spec}A$。如果 $U=D(f)$，则定义坐标环

$$
\mathcal O(U)=A[f^{-1}]，
$$

根据备注 3.4，它在唯一同构意义下是良定义的。

特别地，取 $f=1$，有

$$
\mathcal O(\operatorname{Spec}A)=A。
$$

目前我们希望定义仿射概形，使环范畴与仿射概形范畴之间存在范畴等价；但单独的拓扑空间 $\operatorname{Spec}A$ 并没有记住足够多的关于环 $A$ 的信息。例如，若 $\varphi$ 是域之间的任意映射，它将诱导一个同胚。再如，考虑

$$
A\longrightarrow A_{\mathrm{red}}=A/\operatorname{rad}(0)，
$$

它在谱上诱导的商映射同样是一个同胚。下一讲我们将解决这个问题，解决方案就是这些坐标环 $\mathcal O(U)$。现在先继续研究拓扑。

**命题 3.6**：设 $A$ 是一个环。

1. $\operatorname{Spec}A$ 的主开子集构成拓扑的一个基 $\mathcal B$；
2. 若 $U,V\in\mathcal B$，则 $U\cap V\in\mathcal B$；
3. $\operatorname{Spec}A$ 的所有主开子集都是拟紧的。

*证明*：对于第 1 部分，$\operatorname{Spec}A$ 的任意开子集都可以写成闭集

$$
V(M)=\bigcap_{f\in M}V(f)
$$

的补集，因此集合论告诉我们

$$
U=\bigcup_{f\in M}D(f)。
$$

第 2 部分直接来自此前的计算

$$
V(f)\cup V(g)=V(fg)，
$$

在定义/命题 2.12 的证明中也会用到这一点；于是

$$
D(f)\cap D(g)=D(fg)。
$$

第 3 部分同样显然，因为我们已经把 $\operatorname{Spec}A$ 的子空间 $D(f)$ 识别为 $\operatorname{Spec}A[f^{-1}]$。

现在进入一些纯粹的拓扑定义；它们将帮助我们理解 $\operatorname{Spec}A$ 这类空间究竟有多么奇怪。

**定义 3.7**：设 $X$ 是一个拓扑空间。

1. 如果 $X$ 的所有非空真开子集都两两相交，则称 $X$ 是不可约的。这等价于要求 $X$ 不等于有限个非空真闭子集的并。[^7]
2. 如果点 $x\in X$ 包含于 $X$ 的每个非空开集，则称 $x$ 是一个泛点。
3. 如果对任意不同的 $x,y\in X$，都存在 $X$ 的一个开集 $U$，使它包含 $x$ 或 $y$ 但不同时包含二者，则称 $X$ 是 $T_0$-分离的。
4. 如果对任意不同的点 $x,y\in X$，都存在开集 $U,V\subseteq X$，使得 $x\in U$、$y\in V$ 且 $U\cap V=\varnothing$，则称 $X$ 是 Hausdorff 的。

**备注 3.8**：这些定义有一些显然的推论，实际上只是很快的逻辑练习。如果 $X$ 是 Hausdorff 空间，且 $X$ 不是一个点也不是空集，则 $X$ 不是不可约的。如果 $X$ 有一个泛点，则 $X$ 是不可约的。如果 $X$ 是 $T_0$ 的，则它至多有一个泛点。点 $x\in X$ 是泛点，当且仅当

$$
\overline{\{x\}}=X，
$$

也就是说，当且仅当 $\{x\}$ 的闭包等于 $X$。

上次我们看到 $\operatorname{Spec}\mathbb Z$ 与 $\operatorname{Spec}k[X]$ 有一个泛点，所以它们是不可约的。关于这一点，我们可以作出更一般的陈述。

**引理 3.9**：设 $A$ 是一个整环，则 $(0)$ 是 $\operatorname{Spec}A$ 的一个元素，并且是一个泛点。

*证明*：设 $U$ 是 $\operatorname{Spec}A$ 的一个非空开子集，则在 $\operatorname{Spec}A$ 中有 $U=V(M)^c$，其中 $M\ne0$，因为 $U\ne\varnothing$。因此 $M\not\subseteq(0)$，于是 $(0)\notin V(M)$，从而 $(0)\in U$。

下文中，如果 $X$ 是一个拓扑空间，$S\subseteq X$ 是某个子集，我们称 $S$ 是不可约的（或者称 $x\in S$ 是 $S$ 中的泛点），是指 $S$ 赋予子空间拓扑后满足这一条件。

**命题 3.10**：设 $A$ 是任意环。

1. $\operatorname{Spec}A$ 的不可约闭子集与 $A$ 的素理想一一对应，对应关系为将素理想 $\mathfrak p\subseteq A$ 送到 $V(\mathfrak p)$；
2. 对于 $A$ 的素理想 $\mathfrak p\subseteq A$，有

   $$
   V(\mathfrak p)=\{\mathfrak p\}，
   $$

   这是 $\{\mathfrak p\}$ 的闭包。换言之，$\mathfrak p\in V(\mathfrak p)$ 是 $V(\mathfrak p)$ 的唯一泛点。

*证明*：第 1 部分与命题 3.1 的第 3 部分类似。令 $\mathfrak p\subseteq A$ 是一个素理想，则

$$
V(\mathfrak p)\cong\operatorname{Spec}A/\mathfrak p
$$

是不可约的，因为 $A/\mathfrak p$ 是整环。反过来，如果 $V\subseteq\operatorname{Spec}A$ 是一个不可约闭子集，令 $\mathfrak a=I(V)$。我们要证明 $\mathfrak a$ 是素理想，因此取 $f,g\in A$，满足 $f,g\notin\mathfrak a$ 但 $fg\in\mathfrak a$。这意味着

$$
D(f)\cap V(\mathfrak a)\ne\varnothing，\qquad D(g)\cap V(\mathfrak a)\ne\varnothing，
$$

但

$$
D(f)\cap D(g)\cap V(\mathfrak a)=D(fg)\cap V(\mathfrak a)=\varnothing，
$$

矛盾，因为这说明 $V(\mathfrak a)$ 是可约的。这两个映射互为逆映射的事实就是命题 3.1。

对于第 2 部分，若 $V\subseteq\operatorname{Spec}A$ 是闭集且 $\mathfrak p\in V$，则

$$
\mathfrak a:=I(V)\subseteq\mathfrak p\subseteq A。
$$

这意味着 $V=V(\mathfrak a)\supseteq V(\mathfrak p)$，从而 $V(\mathfrak p)=\{\mathfrak p\}$。利用对每个点 $x\in\operatorname{Spec}A$ 都有 $x\in V(\mathfrak p_x)$ 这一事实，直接检查可知 $\operatorname{Spec}A$ 是 $T_0$ 的，因此任意子空间也都是 $T_0$ 的；这给出了泛点的唯一性。

将仿射概形的所有这些拓扑性质结合起来，就得到一个定理，说明何时可以将空间 $X$ 识别为某个环的 $\operatorname{Spec}A$。

**定理 3.11（Hochster）**：设 $X$ 是一个拓扑空间。以下条件等价：

1. 对某个环 $A$，有 $X\cong\operatorname{Spec}A$；
2. $X$ 是拟紧的，且有一个基 $\mathcal B$，它由关于有限交稳定的拟紧开集组成；此外 $X$ 是 sober 的，即 $X$ 的每个不可约闭子集都有唯一的泛点；
3. $X$ 可以写成有限 $T_0$-空间的逆极限。

这个定理的参考文献是 Hochster 的博士论文《Prime Ideal Structures in Commutative Rings》（1969）。定理的证明涉及构造某个奇怪的环 $A$，使得对于一个特定空间 $X$，$\operatorname{Spec}A$ 与 $X$ 同胚；这里不会给出证明。特别地，这个定理告诉我们 $\operatorname{Spec}A$ 具有一些很强的有限性性质。

**定义 3.12**：如果拓扑空间 $X$ 满足定理 3.11 中列出的三个等价条件中的任意一个，则称 $X$ 是谱空间。

**例 3.13**：令

$$
A=k[X,Y]/(XY)，
$$

则 $\operatorname{Spec}A$ 由 $k^2$ 中位于 $X$ 轴与 $Y$ 轴上的所有点组成，这些点由极大理想表示；此外还包含两条坐标轴本身。$X$ 轴与 $Y$ 轴都是 $\operatorname{Spec}A$ 的不可约闭子集，因此各自包含一个唯一的泛点 $\eta_X$ 与 $\eta_Y$，我们可以把它们看作整条坐标轴。在此情形下，有

$$
\operatorname{Spec}A=\operatorname{Spec}_{\max}A\cup\{\eta_X,\eta_Y\}。
$$

当然，我们知道 $\operatorname{Spec}_{\max}A$ 就是所有从 $A\to k$ 的 $k$-代数同态，也就是满足 $xy=0$ 的所有点 $(x,y)\in k^2$；换言之，就是对所有 $x,y\in k$ 的 $(x,0)$ 与 $(0,y)$。

**例 3.14**：现在令 $A=k[X,Y]$，其中 $k$ 是代数闭域。则 $\operatorname{Spec}A$ 由以下对象组成：由极大理想识别出的 $k^2$ 中所有点；所有不可约曲线 $C\subseteq\operatorname{Spec}A$，它们是带有唯一泛点 $\eta_C$ 且余维为 $1$ 的不可约闭子集；以及整个空间 $\operatorname{Spec}A$ 的泛点 $(0)$。

[^7]: 采用这个等价定义，就很容易看出为什么诸如 $\operatorname{Spec}(\mathbb C[x,y]/(xy))$ 这样的概形不是不可约的，因为它可以看作 $x$ 轴与 $y$ 轴的并。
