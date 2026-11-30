---
title: "代数几何 I 23：赋值谱上的拓扑"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-23
category: mathematics/algebraic-geometry/scholze-ag1
order: 23
---

# 23. 赋值谱上的拓扑（2017-01-19）

本课程接下来的目标，是证明如下定理：域 $k$ 上的紧合正规曲线范畴（态射取支配映射）与超越次数为 $1$ 的有限生成域扩张 $K/k$ 范畴等价。左侧到右侧的函子把曲线 $C$ 送到其函数域 $K(C)$。不过今天先证明命题 22.15；为此需要一个简短的引理。

**引理 23.1**：设 $K/k$ 是超越次数为 $1$ 的有限生成域扩张，且

$$
k\subseteq V\subseteq K
$$

是分式域为 $K$ 的赋值环，则 $V=K$ 或者 $V$ 是离散赋值环。

*证明*：取 $V$ 中的有限生成 $k$-代数 $A\subseteq V$，使 $\operatorname{Frac}A=K$。由于 $V$ 正规，不妨令 $A$ 正规。因此

$$
\dim\operatorname{Spec}A=1，
$$

因为这就是域扩张的超越次数，所以 $\operatorname{Spec}A$ 是 $k$ 上的正规曲线。包含 $A\subseteq V$ 给出映射

$$
\operatorname{Spec}V\longrightarrow\operatorname{Spec}A。
$$

令 $x\in\operatorname{Spec}A$ 为 $\operatorname{Spec}V$ 的闭点 $s$ 的像。于是局部化分解给出局部映射

$$
A_x\longrightarrow V。
$$

我们已经知道 $A_x$ 是离散赋值环。回忆，如果 $W\subseteq K$ 是局部环，则 $W$ 是赋值环，当且仅当对任意局部环 $W\subseteq W'\subseteq K$，只要 $W\to W'$ 是局部映射，就有 $W=W'$（定理 19.1 的第 3 部分）。因此

$$
V=A_x。
$$

*命题 22.15 的证明*：假设 $x,x'\in C$ 且

$$
\mathcal O_{C,x}=\mathcal O_{C,x'}=:V\subseteq K，
$$

则得到两个映射 $\operatorname{Spec}V\to C$，分别把 $\operatorname{Spec}V$ 的闭点送到 $x$ 与 $x'$。[^37] 因此有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & C \arrow[d] \\
\operatorname{Spec}V \arrow[r] \arrow[ur] & \operatorname{Spec}k
\end{tikzcd}
```

分离性的赋值判别法说明这两个映射必须相等，因此 $x=x'$。

现在假设 $C$ 在 $k$ 上是紧合的。我们已经知道 $\nu$ 是单射；为了证明满射，取赋值环

$$
k\subseteq V\subseteq K，\qquad\operatorname{Frac}(V)=K，
$$

则有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & C \arrow[d] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,dashed,"l" description] & \operatorname{Spec}k
\end{tikzcd}
```

紧合性的赋值判别法给出唯一提升

$$
\ell:\operatorname{Spec}V\longrightarrow C，
$$

它对应于一个点 $x\in C$ 与局部映射

$$
\mathcal O_{C,x}\longrightarrow V
$$

（两者都在分式域 $K$ 中）。由赋值环的支配定理，这意味着

$$
V=\mathcal O_{C,x}，
$$

所以 $V$ 在 $\nu$ 的像中。

反过来，再次使用赋值判别法。考虑形如下图的图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K' \arrow[r] \arrow[d] & C \arrow[d] \\
\operatorname{Spec}V' \arrow[r] \arrow[ur,dashed,"l" description] & \operatorname{Spec}k
\end{tikzcd}
```

我们希望知道何时存在提升 $\ell$，以及这样的 $\ell$ 有多少个。令 $x\in|C|$ 为 $|\operatorname{Spec}K'|\to|C|$ 的像。断言，如果 $x\ne\eta$，则总存在唯一提升 $\ell$。

由于 $\dim C=1$，$x\ne\eta$ 意味着 $x$ 是闭点。令 $Z\subseteq C$ 是底层空间满足

$$
|Z|=\{x\}\subseteq|C|
$$

的约化闭子概形。于是 $Z$ 是零维、约化、连通的，因此

$$
Z=\operatorname{Spec}k'，
$$

其中 $k'/k$ 是有限域扩张。映射 $\operatorname{Spec}K'\to C$ 在集合论上经过 $\operatorname{Spec}k'=Z$ 分解；由于 $K'$ 是约化的，它也在概形论意义下分解。任何延拓 $\operatorname{Spec}V'\to C$ 同样必须经过 $Z$ 分解，这次是因为

$$
\operatorname{Spec}K'\subseteq\operatorname{Spec}V'
$$

是稠密的，$Z$ 是闭的，而 $V'$ 也是约化的。

因此只需检验下图中存在唯一的虚线箭头：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K' \arrow[r] \arrow[d] & \operatorname{Spec}k' \arrow[d] \\
\operatorname{Spec}V' \arrow[r] \arrow[ur,dashed] & \operatorname{Spec}k
\end{tikzcd}
```

因为这里都是仿射概形，这等价于交换图表

```tikz {embedFontCss=true}
\begin{tikzcd}
k' \arrow[r] \arrow[dr,dashed] & K' \\
k \arrow[r] \arrow[u] & V' \arrow[u]
\end{tikzcd}
```

至多存在一个映射，当且仅当 $k'\subseteq V'$。但 $k'/k$ 是有限扩张，所以是代数扩张，因而是整扩张。注意 $V'$ 是正规的，且 $k\subseteq V'$，所以 $k'\subseteq V'$，结论成立。

现在考察 $x=\eta$ 的情形，此时

$$
k(x)=k(\eta)=K。
$$

我们希望在以下图表中找到 $f$：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K' \arrow[r] \arrow[d] & C \arrow[d] \\
\operatorname{Spec}V' \arrow[r] \arrow[ur,dashed,"f" description] & \operatorname{Spec}k
\end{tikzcd}
```

任何延拓 $f$ 都是一个映射 $\operatorname{Spec}V'\to C$，等价于给定 $y\in C$ 与局部映射

$$
\mathcal O_{C,y}\longrightarrow V'。
$$

令

$$
V=V'\cap K\subseteq K。
$$

那么 $V$ 仍然是分式域为 $K$ 的赋值环。事实上，对所有 $a\in K^\times\subseteq(K')^\times$，$a$ 与 $a^{-1}$ 中至少有一个属于 $V'$，这意味着二者中至少有一个属于 $V$。

于是有局部环映射 $\mathcal O_{C,y}\to V$，因此所有 $f$ 组成的集合为

$$
\{f\}=\{y\in C\mid\mathcal O_{C,y}=V=V'\cap K\subseteq K'\}。
$$

所以，如果 $\nu$ 是单射，则至多有一个 $f$，这意味着 $C$ 是分离的；如果 $\nu$ 是双射，则恰好有一个 $f$，这意味着 $C$ 在 $k$ 上是紧合的。

特别地，如果 $C$ 是 $k$ 上的紧合正规曲线，则

$$
|C|\cong\operatorname{Spa}(K,k)。
$$

可以简单地把 $\operatorname{Spa}(K,k)$ 上的拓扑定义为由 $\nu$ 诱导的拓扑，但还有一个更独立的定义。

**定义 23.2**：在 $\operatorname{Spa}(K,k)$ 上定义拓扑，其生成开集形如

$$
\{V\subseteq K\mid x_1,\ldots,x_n\in V\}，
$$

其中 $x_i\in K$ 可以任意选取。

这个构造适用于任意域 $k$，称为 Zariski–Riemann 空间。一个非平凡定理说明，当 $X$ 遍历所有满足 $K(X)=K$ 的整射影 $k$-概形时，有

$$
\operatorname{Spa}(K,k)\cong\varprojlim_X|X|。
$$

如果在更高维（不等于 $1$）考察这个逆极限，那么它会大得离谱（参见 blow-up）。当 $n=1$ 时，自然映射 $\nu$ 就是从 $\operatorname{Spa}(K,k)$ 到这个逆极限的同胚。

**引理 23.3**：假设 $K/k$ 是有限生成域扩张，且

$$
\operatorname{trdeg}(K/k)=1。
$$

则 $\operatorname{Spa}(K,k)$ 是一个一维谱空间，具有唯一泛点 $\eta$，其余所有点都是闭点。事实上，$\operatorname{Spa}(K,k)$ 的非空开集 $U$ 恰好满足：$\eta\in U$ 且 $\operatorname{Spa}(K,k)\setminus U$ 是有限集。[^38]

其中一些事实可以在更一般的情形中成立，例如 $K/k$ 的超越次数等于 $\operatorname{Spa}(K,k)$ 的维数。

*证明*：先证明 $\operatorname{Spa}(K,k)$ 有唯一泛点。

*唯一泛点*　给定 $U\ne\varnothing$ 的开集，$U$ 是生成开集

$$
\{V\subseteq K\mid x_1,\ldots,x_n\in V\}
$$

的并，而这些开集都包含 $\{K\}$，即我们的泛点。

*其他所有点都是闭点*　设 $W\ne K$ 是一个满足 $\operatorname{Frac}W=K$ 的 $k$-赋值环，考察

$$
Z=\{V\mid\forall x\in K\setminus W，x\notin V\}\subseteq\operatorname{Spa}(K,k)，
$$

它是闭集。若 $V\in Z$，由 $Z$ 的构造有 $V\subseteq W$。此外，由引理 23.1，$V$ 是赋值环。于是有嵌套包含

$$
V\subseteq W\subseteq K，
$$

从而得到

$$
\operatorname{Spec}K\longrightarrow\operatorname{Spec}W\longrightarrow\operatorname{Spec}V。
$$

由于 $V\subseteq K$ 是规范包含，上面的某个映射必为等式，也就是说是局部映射。因此 $V=W$ 或 $W=K$。但我们假设 $W\ne K$，所以 $V=W$；又显然 $\{W\}\subseteq Z$，故 $Z=\{W\}$。

*开集的刻画*　由上一部分，如果 $U\subseteq\operatorname{Spa}(K,k)$ 包含 $\eta$ 且补集有限，则 $U$ 是开集，因为其补集是有限个闭点的并。

反过来，设 $U$ 是 $\operatorname{Spa}(K,k)$ 的非空开集。不妨设

$$
U=\{V\mid x_1,\ldots,x_n\in V\}=\bigcap_{i=1}^n\{V\mid x_i\in V\}，
$$

所以只需考虑

$$
U=\{V\mid x\in V\}
$$

的情形。令 $Z=\operatorname{Spa}(K,k)\setminus U$，则

$$
Z=\{V\mid x^{-1}\in\mathfrak m_V\}，
$$

因为 $x\notin V$ 意味着 $v_V(x)<0$，从而 $v_V(x^{-1})>0$，即 $x^{-1}\in\mathfrak m_V$。

令

$$
A=k[x^{-1}]\subseteq K，
$$

并令 $\widetilde A$ 为 $A$ 在 $K$ 中的正规化。对所有 $V\in Z$，有 $A=k[x^{-1}]\subseteq V$，而 $V$ 是正规的（因为所有赋值环都是正规的），所以

$$
\widetilde A\subseteq V。
$$

于是得到映射

$$
\operatorname{Spec}V\longrightarrow\operatorname{Spec}\widetilde A，
$$

其目标是 $k$ 上的正规曲线。它本质上由某个 $s\in\operatorname{Spec}\widetilde A$ 给出，从而得到局部映射

$$
\widetilde A_s\longrightarrow V。
$$

由于 $\widetilde A_s$ 是赋值环，得到 $V=\widetilde A_s$。这意味着 $x^{-1}\in\mathfrak m_V$ 蕴含 $s\in V(x^{-1})$，其中 $V(x^{-1})$ 是 $\operatorname{Spec}\widetilde A$ 中 $x^{-1}$ 的零点集。

因此映射

$$
V(x^{-1})\longrightarrow Z
$$

是满射；其定义域是有限的，所以 $Z$ 是有限集。这完成了开集的刻画。

*谱空间*　由开集的刻画可知，$\operatorname{Spa}(K,k)$ 是拟紧的，因为每个非空开集都包含 $\operatorname{Spa}(K,k)$ 中几乎所有点。事实上，同样的论证说明任意开集都是拟紧的。

回忆，谱空间是指拟紧、有关于交封闭的拟紧基，并且每个不可约闭集都有唯一泛点的空间。现在只剩最后一点；但 $\operatorname{Spa}(K,k)$ 的不可约闭子集就是它自身（泛点为 $\eta$）以及各个点（各点都是自身的泛点）。

接下来需要证明另一个引理，否则我们得到的所有 $\operatorname{Spa}(K,k)$ 与 $\nu$ 将无法连接起来。

**引理 23.4**：设 $C$ 是域 $k$ 上的正规曲线，$K=K(C)$。则 $\nu$ 是连续且开映射。特别地，如果 $C$ 是分离的，则 $\nu$ 是开嵌入；如果 $C$ 是紧合的，则 $\nu$ 是同胚。

*证明*：这些问题都是局部的，因此假设 $C=\operatorname{Spec}A$。

*连续性*　检验闭集的原像是闭的。不过我们已经看到，$\operatorname{Spa}(K,k)$ 的非平凡闭子集是有限个闭点的并，因此不妨令

$$
Z=\{V\},\qquad V\ne K。
$$

由于 $C$ 是分离的，且 $\nu$ 是单射（回忆命题 22.15），原像至多是 $C=\operatorname{Spec}A$ 中的一个点；它不是泛点，因此是闭点。

*开性*　设 $x_1,\ldots,x_n\in A$ 生成 $k$-代数 $A$，则 $\nu$ 的像是

$$
\{V\mid x_1,\ldots,x_n\in V\}。
$$

事实上，如果 $V$ 在 $\nu$ 的像中，则 $V=\mathcal O_{C,s}$（某个 $s\in C$），所以 $A\ni x_1,\ldots,x_n\in V$。反过来，如果 $x_1,\ldots,x_n\in V$，则得到映射 $A\to V$，它经过某个 $s\in C=\operatorname{Spec}A$ 处的局部化 $A_s\to V$ 分解。由赋值环的支配性，$V=A_s$，所以 $V$ 在 $\nu$ 的像中。因此 $\nu$ 的像是开集。

[^37]: 回忆，如果 $A$ 是局部环，$X$ 是概形，则

$$
X(A)=\{(x,\alpha)\mid x\in X，\ \alpha:\mathcal O_{X,x}\to A\text{ 是局部环同态}\}。
$$

[^38]: 回忆定义 3.12 中谱空间的定义。
