---
title: "代数几何 I 15：分离概形与局部闭浸入"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-15
category: mathematics/algebraic-geometry/scholze-ag1
order: 15
---

# 15. 分离概形与局部闭浸入（2016-12-08）

本讲由我们的助教 Isabell Große-Brauckmann 讲授。令 $k$ 为一个域。

**定义 15.1**：如果 $k$ 上的概形 $X$ 同构于某个 $n\geq0$ 的 $\mathbb P_k^n$ 的闭子概形，则称 $X$ 是射影的。

注意，射影概形总是 $k$ 上的有限型概形。设

$$
X\subseteq\mathbb P_k^n=\bigcup_{i=0}^nU_i，
$$

其中 $U_i$ 是标准仿射开集，则 $X$ 被 $X\cap U_i$ 覆盖，而每个 $X\cap U_i$ 都是 $U_i$ 中的闭集。由于 $U_i$ 是仿射的，有

$$
X\cap U_i=V(\mathfrak a)，
$$

其中 $\mathfrak a\subseteq\mathcal O_{U_i}(U_i)$，因而它是有限型的。我们在习题单 7 的问题 4(ii) 中证明过，当 $R$ 是 Noether 环时，$\mathbb P_R^n$ 的所有闭子概形都由齐次方程生成。

现在回顾这个证明的一个较短版本，其中 $R=k$ 是一个域。先回忆 Serre 扭层的整体截面：

$$
\mathcal O(d)(\mathbb P_k^n)=k[X_0,\ldots,X_n]_d:=\{f\in k[X_0,\ldots,X_n]\mid f\text{ 是 }d\text{ 次齐次多项式}\}。
$$

**命题 15.2**：设 $X\subseteq\mathbb P_k^n$ 是一个闭子概形，则存在某些齐次多项式 $f_1,\ldots,f_m\in k[X_0,\ldots,X_n]$，使

$$
X\cong V(f_1,\ldots,f_m)\subseteq\mathbb P_k^n。
$$

给定概形 $S$、向量丛 $E$ 与整体截面 $s\in\Gamma(S,E)$，定义 $V(s)$ 为 $S$ 的闭子概形，它对应于理想层 $\mathcal I$；这里 $\mathcal I$ 是对截面

$$
s:\mathcal O_X\longrightarrow E
$$

取对偶得到的映射

$$
s^\vee:E^\vee\longrightarrow\mathcal O_X^\vee\cong\mathcal O_X
$$

的像。

*证明*：令 $i:X\to\mathbb P_k^n$ 为闭浸入，并置

$$
\mathcal I=\ker\bigl(i^{\#}:\mathcal O_{\mathbb P_k^n}\longrightarrow i_*\mathcal O_X\bigr)，
$$

由命题 11.15，$\mathcal I$ 是相干层。习题单 7 的问题 4（有时称为 Serre 定理）说明，存在 $d\in\mathbb Z$，使得

$$
\mathcal I(d):=\mathcal I\otimes_{\mathcal O_{\mathbb P_k^n}}\mathcal O_{\mathbb P_k^n}(d)
$$

由有限多个整体截面生成。因此得到满射

$$
\bigoplus_{i=1}^m\mathcal O_{\mathbb P_k^n}
\xrightarrow{\ \varphi\ }\mathcal I(d)\subseteq\mathcal O(d)。
$$

令 $f_i=\varphi(e_i)$，则 $\mathcal I(d)$ 实际上就是 $f_1,\ldots,f_m$ 在 $\mathcal O(d)$ 中的像。断言 $X=V(s)$，其中 $s=(f_1,\ldots,f_m)$。只需证明对所有 $i=0,\ldots,n$ 有

$$
X\cap U_i=V(s)\cap U_i。
$$

不妨令 $i=0$，从而 $U_0=\operatorname{Spec}k[X_1,\ldots,X_n]$；那么 $\mathcal O(d)$ 上的限制映射简单地把 $f_j$ 送到

$$
f_j(1,X_1,\ldots,X_n)。
$$

因此

$$
V(f_1,\ldots,f_m)\cap U_i
=V\bigl(f_1(1,X_1,\ldots,X_n),\ldots,f_m(1,X_1,\ldots,X_n)\bigr)\subseteq U_i。
$$

我们还知道 $\mathcal I(U_i)$ 由 $f_j(1,X_1,\ldots,X_n)$（$j=1,\ldots,m$）生成，这意味着

$$
\begin{aligned}
X\cap U_i
&=\operatorname{Spec}\left(\frac{\mathcal O_X(U_i)}{\mathcal I(U_i)}\right)\\
&=\operatorname{Spec}\left(\frac{k[X_1,\ldots,X_n]}{(f_1(1,X_1,\ldots,X_n),\ldots,f_m(1,X_1,\ldots,X_n))}\right)。
\end{aligned}
$$

这正是 $V(f_1,\ldots,f_m)\cap U_i$。

**例 15.3**：考虑以下仿射曲线：

$$
X_0=\operatorname{Spec}k[x,y]/(y^2-x^3-ax-b)\subseteq\mathbb A_k^2。
$$

可以将它“紧化”为

$$
X=V(Y^2Z-X^3-aXZ^2-bZ^3)\subseteq\mathbb P_k^2。
$$

注意 $X\cap U_2=X_0$，所以可以恢复未紧化的对象。已知当 $n\geq4$ 时，不能把正规紧化的超椭圆曲线

$$
y^2=x^n+a_{n-1}x^{n-1}+\cdots+a_0
$$

嵌入 $\mathbb P_k^2$ 中，至少需要 $\mathbb P_k^3$。

这里“紧化”究竟是什么意思？由于我们的概形具有仿射开集的有限覆盖，所以作为空间它们是拟紧的；但我们从不希望对概形强加 Hausdorff 性，因为这并不自然。[^25] 我们想要类似这样的概念：$\mathbb C$ 上的有限型概形 $X$ 是紧的（或者也许需要一个新词，称为紧合），如果 $X(\mathbb C)$ 在解析拓扑下是紧 Hausdorff 空间。

例如，$\mathbb A_\mathbb C^n$ 不紧，因为

$$
\mathbb A_\mathbb C^n(\mathbb C)\cong\mathbb C^n，
$$

但 $\mathbb P_\mathbb C^n$ 应当是紧的，因为

$$
\mathbb P_\mathbb C^n(\mathbb C)=\mathbb{CP}^n
$$

是紧的。今天从一个较弱的概念开始，然后逐步建立起来。

**定义 15.4（预定义）**：$\mathbb C$ 上的概形 $X$ 称为分离的，如果 $X(\mathbb C)$ 是 Hausdorff 的。

非分离概形的一个例子是经典的带双原点仿射直线。为了推广这个概念，回忆拓扑空间成为 Hausdorff 空间的含义。

**命题 15.5**：空间 $T$ 是 Hausdorff 的，当且仅当对角线

$$
\Delta\subseteq T\times T
$$

是闭集。

*证明*：取 $t\ne t'\in T$。$(t,t')$ 在 $T\times T$ 中的一个邻域由 $U\times V$ 给出，其中 $t\in U$、$t'\in V$。此时

$$
(U\times V)\cap\Delta=U\cap V\subseteq T。
$$

当且仅当 $t,t'$ 分别有开邻域 $U,V$ 且 $U\cap V=\varnothing$ 时，我们可以在 $T\times T$ 中找到 $(t,t')$ 的一个开邻域，使其与对角线不相交。

现在有了定义分离概形的更好想法。

**定义 15.6**：概形态射 $f:X\to S$ 称为分离的，如果相对对角线

$$
\Delta_{X/S}:X\longrightarrow X\times_SX，\qquad x\longmapsto(x,x)
$$

是一个闭浸入。概形 $X$ 称为分离的，如果 $X\to\operatorname{Spec}\mathbb Z$ 是分离的。

回忆，我们之前看到

$$
|X\times_SX|\ne|X|\times_{|S|}|X|，
$$

所以分离概形不一定是 Hausdorff 空间。这很好，因为如果分离概形必然是 Hausdorff 的，那将是一个非常强的限制。回忆，闭浸入 $i:X\to Y$ 是拓扑空间的闭嵌入，并且

$$
i^{\#}:\mathcal O_Y\longrightarrow i_*\mathcal O_X
$$

是满射。当检验对角线映射是闭浸入时，$\Delta^{\#}$ 是上同态这一事实自动成立，因此只需检验拓扑条件。

**定义 15.7**：映射 $i:X\to Y$ 称为局部闭浸入，如果：

1. $|i|:|X|\to|Y|$ 是空间的局部闭浸入，并且 $|X|$ 在其闭包中是开集；
2. $i^{\#}:i^{-1}\mathcal O_Y\to\mathcal O_X$ 是满射。

这只是一个细微变化，但注意 $i^{\#}$ 是定义在较小空间 $X$ 上的层态射，因此我们预期这个条件比闭浸入的条件更弱。

**命题 15.8**：设 $i:X\to Y$ 是概形的态射。则 $i$ 是局部闭浸入，当且仅当 $i$ 可以写成先作闭浸入、再作开浸入。

*证明*：开浸入与闭浸入都是局部闭浸入，而局部闭浸入的复合仍是局部闭浸入，因此一个方向成立。反过来，设 $i$ 是局部闭浸入，则 $|X|\subseteq|Y|$ 是空间的局部闭集；也就是说，存在开集 $|V|\subseteq|Y|$，使 $|X|\subseteq|V|$ 是闭集。于是存在唯一的开子概形 $V\subseteq Y$，其底层空间为 $|V|$，并且 $X\to V$ 是闭浸入。

**命题 15.9**：设 $f:X\to S$ 是概形的态射，则对角线映射

$$
\Delta_{X/S}:X\longrightarrow X\times_SX
$$

是局部闭浸入。如果 $X$ 与 $S$ 都是仿射的，则它实际上是闭浸入。

*证明*：先假设 $X$ 与 $S$ 都是仿射的，令 $X=\operatorname{Spec}A$、$S=\operatorname{Spec}R$，则

$$
X\times_SX\cong\operatorname{Spec}(A\otimes_RA)，
$$

并且映射 $\Delta_{X/S}:X\to X\times_SX$ 对应于乘法映射

$$
A\otimes_RA\longrightarrow A，
$$

它是满射。因此在这个情形下 $\Delta_{X/S}$ 是闭浸入。

一般地，对任意 $x\in X$，取一个包含 $x$ 的仿射开集 $U$，使 $x\in U=\operatorname{Spec}A\subseteq X$，且它映到 $S$ 中的 $\operatorname{Spec}R\subseteq S$。再次有

$$
W=\operatorname{Spec}A\times_{\operatorname{Spec}R}\operatorname{Spec}A
\cong\operatorname{Spec}(A\otimes_RA)，
$$

它是 $\Delta(U)$ 的一个开邻域。此外

$$
\Delta(X)\cap W
=\Delta(X)\cap(\operatorname{Spec}A\times_{\operatorname{Spec}R}\operatorname{Spec}A)
=\operatorname{Spec}A
$$

由仿射情形知它在 $W$ 中是闭的，因此 $\Delta_{X/S}$ 是局部闭浸入。

注意，证明并没有说明 $\Delta$ 是闭的。事实上，对 $X\subseteq X$ 的仿射开集 $U$，开集 $U\times_SU\subseteq X\times_SX$ 甚至未必覆盖 $X\times_SX$。

这个命题有一些直接推论。

**推论 15.10**：如果 $X$ 是仿射概形，且定义在仿射概形 $S$ 上，则 $X$ 在 $\operatorname{Sch}/S$ 中是分离的。

下面的推论正是我们一直想证明的内容。

**推论 15.11**：$S$ 上的概形态射 $f:X\to S$ 是分离的，当且仅当

$$
|\Delta_{X/S}|(|X|)\subseteq|X\times_SX|
$$

是一个闭子空间。

*证明*：局部闭浸入与闭浸入之间唯一不同的条件是，闭浸入还要求 $|\Delta_{X/S}|(|X|)\subseteq|X\times_SX|$ 是闭子空间。事实上，如果 $|\Delta_{X/S}|(|X|)$ 是闭的，那么希望对每个 $y\in X\times_SX$，下面的映射是满射：

$$
\Delta_y^{\#}:\mathcal O_{X\times_SX,y}\longrightarrow(i_*\mathcal O_X)_y
=\begin{cases}
0,&y\notin|\Delta|(|X|)，\\
\mathcal O_{X,y},&y\in|\Delta|(|X|)。
\end{cases}
$$

然而，映射

$$
\Delta^*:\mathcal O_{X\times_SX,y}\longrightarrow\mathcal O_{X,x}
$$

总是满射，因为有如下分解：

```tikz {embedFontCss=true}
\begin{tikzcd}
\mathcal O_{X,x} \arrow[r,"\operatorname{pr}_i^*"] \arrow[dr,"\operatorname{id}_X^*"'] & \mathcal O_{X\times_SX,x} \arrow[d,"\Delta_{X/S}^{\#}"] \\
& \mathcal O_{X,x}
\end{tikzcd}
```

**命题 15.12**：考虑概形的如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
X \arrow[dr,"h"'] \arrow[rr,"f"] && Y \arrow[dl,"g"] \\
& Z &
\end{tikzcd}
```

1. 如果 $f$ 与 $g$ 是分离的，则 $h$ 也是分离的；
2. 如果 $h$ 是分离的，则 $f$ 也是分离的。

*证明*：对于第 1 部分，将对角线映射 $\Delta_{X/Z}$ 分解为以下其他对角线映射：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
X \arrow[r,"\Delta_{X/Y}"] \arrow[dr,"\Delta_{X/Z}"'] & X\times_YX \arrow[r,"\cong"] \arrow[d] & (X\times_ZX)\times_{Y\times_ZY}Y \arrow[d,"(X\times_ZX)\times_{Y\times_ZY}\Delta_{Y/Z}"] \\
& X\times_ZX \arrow[r,"\cong"'] & (X\times_ZX)\times_{Y\times_ZY}(Y\times_ZY)
\end{tikzcd}
```

这里 $\Delta_{X/Y}$ 是闭浸入，第二个映射只是一个闭浸入的底变换，因此也是闭浸入。所以 $\Delta_{X/Z}$ 是闭浸入。

第 2 部分来自下图：

```tikz {embedFontCss=true}
\begin{tikzcd}
& {|X\times_YX|} \arrow[dd,"i_3"] & \\
{|X|} \arrow[ur,"i_1"] \arrow[dr,"i_2"'] & & \\
& {|X\times_ZX|} &
\end{tikzcd}
```

如果 $i_2(|X|)$ 是闭的，那么

$$
i_1(|X|)=i_3^{-1}(i_2(|X|))
$$

也是闭的，结论得证。

[^23]: 概形 $X$ 的闭子概形 $Z$ 与 $\mathcal O_X$ 的拟凝聚理想子层一一对应。我们把闭子概形 $i:Z\to X$ 送到 $i^{\#}:\mathcal O_X\to i_*\mathcal O_Z$ 的核，把理想子层 $\mathcal I$ 送到 $\mathcal O_X/\mathcal I$ 的支集。证明见 Hartshorne [3，第 116 页，命题 II.5.9]。

[^24]: 给定环 $R$、$X=\mathbb P_R^n$ 以及有限型的拟凝聚 $\mathcal O_X$-模 $M$。证明存在 $d\in\mathbb Z$，使得对所有 $m\geq d$，$\mathcal O_X$-模 $M\otimes_{\mathcal O_X}\mathcal O_X(m)$ 都由整体截面生成。

[^25]: Hausdorff 的谱空间自动是有限离散的，特别地是零维的。
