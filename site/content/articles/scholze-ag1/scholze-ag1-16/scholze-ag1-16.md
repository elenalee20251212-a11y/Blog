---
title: "代数几何 I 16：概形的紧合态射"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-16
category: mathematics/algebraic-geometry/scholze-ag1
order: 16
---

# 16. 概形的紧合态射（2016-12-13）

回忆定义 15.1，它也可以等价地表述为：如果存在某个 $n\geq0$ 的闭浸入

$$
i:X\longrightarrow\mathbb P_k^n，
$$

则称概形 $X$ 在 $k$ 上是射影的。我们在习题单 6 的问题 2 中研究过 Segre 嵌入；它说明两个射影空间的乘积是射影的。现在给出一个简短推论。

**推论 16.1**：如果 $X$ 与 $Y$ 是 $k$ 上的两个射影概形，则 $X\times_kY$ 是射影的。

*证明*：取闭浸入

$$
i_X:X\to\mathbb P_k^n，\qquad i_Y:Y\to\mathbb P_k^m
$$

其中 $n,m\geq0$。由命题 16.3，下面的复合是闭浸入：

```tikz {embedFontCss=true}
\begin{tikzcd}
X\times_kY \arrow[r,"i_X\times i_Y"] & \mathbb P_k^n\times_k\mathbb P_k^m \arrow[r,"\mathrm{Segre}"] & \mathbb P_k^{nm+n+m}
\end{tikzcd}
```

**定义 16.2**：设 $\mathcal P$ 是概形态射的一个性质（例如有限型、开/闭/局部闭浸入、分离等），称 $\mathcal P$ 具有以下性质：

1. **COMP（复合相容）**：若两个态射都具有 $\mathcal P$，则它们的复合也具有 $\mathcal P$；
2. **BC（底变换相容）**：对任意 $f:X\to S$ 与 $g:S'\to S$，如果 $f$ 具有 $\mathcal P$，则

   $$
   f\times_SS':X\times_SS'\longrightarrow S'
   $$

   也具有 $\mathcal P$；
3. **PROD（乘积相容）**：给定具有 $\mathcal P$ 的态射 $f:X\to Y$ 与 $f':X'\to Y'$，则

   $$
   f\times f':X\times X'\longrightarrow Y\times Y'
   $$

   也具有 $\mathcal P$，其中纤维积取在 $\operatorname{Spec}\mathbb Z$ 上。[^27]
4. **LOCT（目标上局部）**：对任意 $f:X\to S$，如果 $S$ 有一个开覆盖 $\{U_i\}$，使

   $$
   f\times_SU_i:X\times_SU_i\longrightarrow U_i
   $$

   对所有 $i$ 都具有 $\mathcal P$，则 $f$ 具有 $\mathcal P$；
5. **LOCS（源上局部）**：对任意 $f:X\to S$，如果 $X$ 有一个开覆盖 $\{V_i\}$，使限制态射 $f|_{V_i}$ 对所有 $i$ 都具有 $\mathcal P$，则 $f$ 具有 $\mathcal P$。

下一个命题的证明我们肯定不会在这里给出，但 Görtz–Wedhorn [2，第 573–577 页]中有一个命题给出了证明或至少给出了证明方向。它们都相对直接。

**命题 16.3**：如果 $\mathcal P$ 是闭浸入、开浸入、局部闭浸入或有限型，则 $\mathcal P$ 满足 COMP、BC、PROD 与 LOCT。

课程中曾有人建议，局部闭浸入也满足 LOCS，但映射

$$
f:\operatorname{Spec}k\amalg\operatorname{Spec}k\longrightarrow\operatorname{Spec}k
$$

（其中 $k$ 是一个域）给出了这一说法的明显反例。

*例子的证明*：考察闭浸入是否关于底变换封闭。设有以下概形的拉回方块：

```tikz {embedFontCss=true}
\begin{tikzcd}
X'=X\times_YY' \arrow[r,"i'"] \arrow[d] & Y' \arrow[d] \\
X \arrow[r,"i"'] & Y
\end{tikzcd}
```

假设 $i$ 是闭浸入，现在证明 $i'$ 是闭浸入。根据闭浸入的定义，注意到此时 $\mathcal P$ 具有 LOCT，因此可以在 $Y'$ 与 $Y$ 上局部工作。令 $Y'=\operatorname{Spec}B'$、$Y=\operatorname{Spec}B$。由于 $i$ 是闭浸入，$X=\operatorname{Spec}A$，其中由 $i$ 诱导的环同态

$$
\widetilde i:B\longrightarrow A
$$

是满射。于是

$$
X'\cong\operatorname{Spec}(B'\otimes_BA)，
$$

并且有满射

$$
B'\longrightarrow B'\otimes_BA，
$$

因为环的满射在底变换下保持满射。因此 $i'$ 是闭浸入。

回忆定义 15.6 中的分离态射。

**例 16.4**：如果 $\mathbb C$ 上的概形 $X$ 是分离的，那么 $X(\mathbb C)$ 在复拓扑下是 Hausdorff 的。非分离概形的一个例子是带双原点的仿射直线。

这就给出了用概形理论语言定义代数簇所需的所有形容词。

**定义 16.5**：代数闭域 $k$ 上的代数簇，是一个在 $k$ 上有限型的整分离概形，也就是说，是一个分离的预代数簇。

从历史上看，Grothendieck 最初定义概形时，将概形称为预概形，而把分离的预概形称为概形。对他来说，分离性如此重要，以至于它被纳入概形的定义之中。

**命题 16.6**：如果 $X$ 是分离的，且 $U,V\subseteq X$ 是仿射开子集，则 $U\cap V$ 是仿射开子集。

*证明*：可以把 $U\cap V$ 重写为

$$
U\cap V=(U\times V)\times_{X\times X}X\subseteq U\times V。
$$

由于 $\Delta_X$ 是闭浸入，再利用闭浸入的底变换性质，可以断定 $U\cap V$ 在仿射概形 $U\times V$ 中是闭的，因此它也是仿射的。

**备注 16.7**：对非分离概形，这一点失败。例如，对带双原点的仿射直线，$\mathbb A_k^2\setminus\{0\}$ 是两个 $\mathbb A_k^2$ 的交，但它不是仿射的（见例 7.9）。

下面的推论说明“分离”是一个很好的词。

**推论 16.8**：如果 $X$ 是分离的，则 $|X|$ 是拟分离的。

*证明*：给定 $U,V\subseteq X$，其中 $U,V$ 是拟紧开集，我们希望证明 $U\cap V$ 是拟紧开集。如果用有限个仿射开集 $U_i$ 与 $V_j$ 分别覆盖 $U$ 与 $V$，则 $U\cap V$ 是有限个 $U_i\cap V_j$ 的并；由命题 16.6，这些交都是仿射开集，因此 $U\cap V$ 是拟紧的。

注意，上面的条件在逻辑上并不等价，我们只有一个蕴含。备注 16.7 解释了原因。

**命题 16.9**：任意仿射概形都是分离的。

*证明*：如果 $X=\operatorname{Spec}A$，则对角线映射由满射

$$
A\otimes_{\mathbb Z}A\longrightarrow A
$$

诱导。

**命题 16.10**：设 $f:X\to S$ 是概形态射，其中 $S$ 是分离的，则 $f$ 分离，当且仅当 $X$ 分离（即在 $\operatorname{Spec}\mathbb Z$ 上分离）。

*证明*：这就是上次的命题 15.12。

**命题 16.11**：当 $\mathcal P$ 是分离态射这一类性质时，$\mathcal P$ 满足 COMP、BC、PROD 与 LOCT。

分离性不满足 LOCS，因为所有仿射概形都是分离的。

*证明*：由于对角线映射关于底变换表现良好，这个命题按定义归约为闭浸入的相应性质。

**定义 16.12**：拓扑空间的映射 $f:X\to S$ 称为泛闭的，如果对 $S$ 的每个拓扑空间映射 $S'\to S$，映射

$$
X\times_SS'\longrightarrow S'
$$

都是闭映射（即闭集的像是闭集）。换句话说，$f:X\to S$ 泛闭，当且仅当它在任意底变换下都保持闭性。概形态射 $f:X\to S$ 泛闭，是指对所有概形映射 $S'\to S$，映射

$$
X\times_SS'\longrightarrow S'
$$

都是闭映射。

注意，在概形情形中，我们并不是要求

$$
|X|\times_{|S|}|S'|\longrightarrow|S'|
$$

是闭映射。这个定义的一点动机来自点集拓扑中的如下陈述：给定紧 Hausdorff 空间 $X$ 与任意拓扑空间 $T$，投影映射

$$
X\times T\longrightarrow T
$$

总是闭映射。

**定义 16.13**：概形态射 $f:X\to S$ 称为紧合的（德语为 *eigentlich*），如果它是分离的、有限型的且泛闭的。$S$ 上的概形称为紧合的，是指其结构映射 $X\to S$ 是紧合的。

**例 16.14**：这个定义的直观如下：$\mathbb C$ 上的概形 $X$ 紧合，当且仅当 $X(\mathbb C)$ 是紧 Hausdorff 空间。例如，$\mathbb A_\mathbb C^n$ 不是紧合的，因为

$$
\mathbb A_\mathbb C^n(\mathbb C)\cong\mathbb C^n
$$

不是紧的。另一方面，$\mathbb P_\mathbb C^n$ 是紧合的，因为

$$
\mathbb P_\mathbb C^n(\mathbb C)\cong\mathbb{CP}^n
$$

是紧 Hausdorff 空间。

我们将在第 19 讲使用紧合性的赋值判别法证明下面这个大定理。

**定理 16.15**：映射

$$
\mathbb P_{\mathbb Z}^n\longrightarrow\operatorname{Spec}\mathbb Z
$$

是紧合的。

这相当于说，如果 $S$ 是任意概形，并且

$$
Z\subseteq|\mathbb P_{\mathbb Z}^n\times S|
$$

是 Zariski 闭子集，则 $|Z|$ 在 $S$ 中的像是 Zariski 闭的。在证明之前，先看一些推论。

**推论 16.16**：如果 $k$ 是一个域，且 $X$ 在 $k$ 上是射影的，那么 $X$ 在 $k$ 上是紧合的。

*证明*：取闭浸入 $i:X\to\mathbb P_k^n$。现在使用紧合态射满足 COMP、BC、PROD 与 LOCT 这一容易的事实。这是显然的，因为这里只需对泛闭映射检验这些性质（有限型与分离性已在命题 16.3 中提及）。

例如，设 $f:X\to Y$ 与 $g:Y\to Z$ 是紧合态射，则 $g\circ f:X\to Z$ 是分离且有限型的；对任意 $Z'\to Z$，有

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=4em]
{|X\times_ZZ'|=|X\times_Y(Y\times_ZZ')|} \arrow[r,"f'"] & {|Y\times_ZZ'|} \arrow[r,"g'\!" ] & {|Z'|}
\end{tikzcd}
```

这里 $f'=f\times_Y\operatorname{id}_{Y\times_ZZ'}$、$g'=g\times_Z\operatorname{id}_{Z'}$ 分别是 $f$ 与 $g$ 的底变换。由于 $f$ 与 $g$ 都是泛闭的，复合映射也是泛闭的，因此 $g\circ f$ 也是紧合的。

于是由定理 16.15，$\mathbb P_k^n\to\operatorname{Spec}k$ 是紧合的。闭浸入也是紧合的（见命题 16.17），所以由 COMP 与 BC，复合

$$
X\longrightarrow\mathbb P_k^n\longrightarrow\operatorname{Spec}k
$$

是紧合的。

**命题 16.17**：设 $i:Z\to X$ 是闭浸入，则 $i$ 是紧合的。

*证明*：紧合性具有 LOCT，因此可以假设 $X=\operatorname{Spec}A$、$Z=\operatorname{Spec}A/I$，其中 $I\subseteq A$ 是某个理想。特别地，$Z$ 是仿射的，所以 $i$ 是分离的；而 $A/I$ 是有限生成的 $A$-代数，所以 $i$ 是有限型的。

此外，对任意 $X'\to X$，底变换

$$
i':Z'=Z\times_XX'\longrightarrow X'
$$

是闭浸入，因为闭浸入在底变换下保持不变。这意味着

$$
|i'|:|Z'|\longrightarrow|X'|
$$

是闭嵌入，特别是闭映射。因此 $i$ 是泛闭的，结论成立。

[^26]: 这里我们利用概形值点构造了一个映射 $\mathbb P_R^m\times\mathbb P_R^n\to\mathbb P_R^{mn+m+n}$（事实证明它是闭浸入）。

[^27]: PROD 与 BC 一起蕴含，对任意概形 $S$ 的乘积也属于 $\mathcal P$。
