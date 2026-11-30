---
title: "代数几何 II 8：第一上同调群"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-08
category: mathematics/algebraic-geometry/scholze-ag2
order: 8
---

# 8. 第一上同调群

上次我们讨论了拓扑空间 $X$ 上、系数为阿贝尔群层 $G$ 的 $G$-扭子。我们定义了
$$
H^1(X,G)=\{G\text{-torsors}\},
$$
其中有一个特别的基点 $G$。今天重新表述命题 7.10。

**命题 8.1**：设 $X$ 是仿射概形，$G=M$ 是 $X$ 上的拟凝聚 $\mathcal O_X$-模层，则
$$
H^1(X,M)=\{*\}。
$$

为了说明这一点，我们证明一个更一般的命题。

**命题 8.2**：设 $X$ 是一个概形，$M$ 是 $X$ 上的拟凝聚 $\mathcal O_X$-模层，则
$$
H^1(X,M)=\{\text{extensions of }\mathcal O_X\text{-modules }\widetilde M,\ 0\to M\to\widetilde M\to \mathcal O_X\to0\}/\cong,
$$
也就是说，它是 $M$ 与 $\mathcal O_X$ 的扩张按同构取商的集合。更确切地说，实际上有范畴等价：$X$ 上的 $M$-扭子范畴（记为 $\operatorname{Tors}_M$）与 $M$ 和 $\mathcal O_X$ 作为 $\mathcal O_X$-模的扩张范畴（记为 $\operatorname{Exten}_M$）等价。

这个命题事实上对任意带环空间 $(X,\mathcal O_X)$ 都成立，但我们不需要这样的普遍性。$\operatorname{Exten}_M$ 中的映射是使下图交换的映射 $f:\widetilde M\to\widetilde M'$：
```tikz {embedFontCss=true}
\begin{tikzcd}
0 \arrow[r] & M \arrow[r] \arrow[d,"\operatorname{id}_M"] & \widetilde M \arrow[r] \arrow[d,"f"] & \mathcal O_X \arrow[r] \arrow[d,"\operatorname{id}_{\mathcal O_X}"] & 0 \\
0 \arrow[r] & M \arrow[r] & \widetilde M' \arrow[r] & \mathcal O_X \arrow[r] & 0
\end{tikzcd}
```
因此由五引理，所有这样的 $f$ 都是同构。还要注意，所有扩张 $\widetilde M$ 自动都是拟凝聚的，因为定义它们的正合列局部分裂。

**备注 8.3**：设 $X$ 是一个空间，$G$ 是群层，$P$ 与 $P'$ 都是 $G$-扭子。$\operatorname{Tors}_G$ 中的映射 $f:P\to P'$ 必须与 $G$-作用交换，因此是同构。

我们可以局部地检验这一点，所以 $P(X)\neq\varnothing\neq P'(X)$，于是由备注 7.8 有
$$
P\simeq G\simeq P'。
$$
因此只需考察与 $G$-作用交换的映射 $f:G\to G$（这里的作用一直暗中取为左作用）。令 $g=f(1)\in G(X)$，则对所有 $U\subseteq X$ 和 $h\in G(U)$，由 $f$ 必须满足的等变性得到
$$
f(h)=f(1)\cdot h。
$$
所以 $f$ 只是右乘 $g$，它是同构，逆映射为右乘 $g^{-1}$。

从这个证明还可以看到，$G$ 作为 $G$-扭子的自同构群恰好是 $G(X)$。

*命题 8.2 的证明*：有一个函子
$$
\Phi:\operatorname{Exten}_M\longrightarrow\operatorname{Tors}_M，
$$
它把扩张 $\widetilde M$ 送到如下定义的 $M$-扭子 $P_{\widetilde M}$：
$$
U\longmapsto\{s\in\widetilde M(U)\mid p(s)=1\}，
$$
其中 $p:\widetilde M\to \mathcal O_X$ 是扩张中的映射。因此 $P_{\widetilde M}$ 的局部截面就是 $p$ 的局部截面。

我们当然需要说明这确实是一个 $M$-扭子。若 $m\in M(U)$，则作用把截面 $s$ 送到 $s+m$；由于 $m\in M(U)$ 意味着它属于 $p$ 的核，所以 $s+m$ 仍在 $P_{\widetilde M}(U)$ 中。如果 $s\in P_{\widetilde M}(U)$，则映射
$$
M(U)\longrightarrow P_{\widetilde M}(U),\qquad m\longmapsto s+m
$$
是同构，因为 $P_{\widetilde M}(U)=s+M(U)$。

为了说明各个茎非空，令 $X=\operatorname{Spec}A$。于是定义 $\widetilde M$ 的正合列等价于 $A$-模正合列
$$
0\longrightarrow M\longrightarrow\widetilde M\longrightarrow A\longrightarrow0，
$$
它分裂，因为 $A$ 是投射 $A$-模。

现在检查这个函子是全忠实且本质满的。对于前者，设 $\widetilde M$ 和 $\widetilde M'$ 是 $\operatorname{Exten}_M$ 中的两个对象，我们希望通过函子 $\Phi$ 得到
$$
\operatorname{Hom}_{\operatorname{Exten}_M}(\widetilde M,\widetilde M')
\simeq
\operatorname{Hom}_{\operatorname{Tors}_M}(P_{\widetilde M},P_{\widetilde M'})。
$$
两边分别是如下层的整体截面：
$$
\mathcal{H}om_{\operatorname{Exten}_M}(\widetilde M,\widetilde M')
\longrightarrow
\mathcal{H}om_{\operatorname{Tors}_M}(P_{\widetilde M},P_{\widetilde M'})。
$$
我们要证明这是层的同构，而这可以局部完成。令 $X=\operatorname{Spec}A$。在仿射情形中，
$$
\widetilde M\simeq M\oplus \mathcal O_X\simeq\widetilde M'。
$$
于是
$$
\operatorname{Hom}_{\operatorname{Exten}_M}(M\oplus \mathcal O_X,M\oplus \mathcal O_X)
\simeq
\left\{\begin{pmatrix}\operatorname{id}_M&\operatorname{Hom}_{\mathcal O_X}(\mathcal O_X,M)\\0&\operatorname{id}_{\mathcal O_X}\end{pmatrix}\right\}
\simeq M
\simeq\operatorname{Hom}_{\operatorname{Tors}_M}(M,M)，
$$
其中我们注意到，在仿射情形 $P_{\widetilde M}=M$ 且 $P_{\widetilde M'}=M$。这说明 $\Phi$ 是全忠实的。

为了证明本质满，令 $P$ 是任意 $M$-扭子。在 $X=\bigcup U_i$ 上局部地存在唯一（差一个唯一同构）的相应扩张 $\widetilde M_i$，使得
$$
P_{\widetilde M_i}\simeq P|_{U_i}，
$$
因为局部地 $P\simeq G$。这些扩张在唯一同构意义下唯一，并且由全忠实性它们可以粘合成一个整体扩张 $\widetilde M$，满足
$$
P_{\widetilde M}\simeq P。
$$

描述最后一步的一种漂亮说法是：把开集 $U\subseteq X$ 送到局部扩张范畴 $\operatorname{Exten}_{M|_U}$ 的赋值，与把 $U$ 送到 $\operatorname{Tors}_{M|_U}$ 的赋值，都是 $X$ 上的层叠。这些是层的推广，也是 Stacks Project [8] 的基础。$\square$

*命题 8.1 的证明*：如果 $X=\operatorname{Spec}A$ 是仿射的，那么 $H^1(X,M)$ 就是 $M$ 的扩张，而这些扩张就是 $A$-模扩张
$$
0\longrightarrow M\longrightarrow\widetilde M\longrightarrow A\longrightarrow0，
$$
其中 $\widetilde M=M\oplus A$，因为 $A$ 是投射 $A$-模。$\square$

回忆，如果 $X$ 是拓扑空间，且
$$
0\longrightarrow F'\longrightarrow F\longrightarrow F''\longrightarrow0
$$
是阿贝尔群层的正合列，那么整体截面函子一般只在左端正合，在右端并不正合。

**命题 8.4**：在上述情形下，存在自然正合列
$$
0\longrightarrow\Gamma(X,F')\longrightarrow\Gamma(X,F)\longrightarrow\Gamma(X,F'')\xrightarrow{\delta}H^1(X,F')。
$$

*证明*：取 $s\in\Gamma(X,F'')$，定义一个 $F'$-扭子 $P_s$：
$$
U\longmapsto\{t\in F(U)\mid p(t)=s|_U\}，
$$
其 $F'$-作用由 $t\mapsto t+t'$（$t'\in F'(U)$）给出。利用上面对函子 $\Phi$ 的检验，以及 $F\to F''$ 是满射这一事实，可以验证这是一个 $F'$-扭子。置
$$
\delta(s)=[P_s]\in H^1(X,F')。
$$
检验正合性只需注意
$$
\delta(s)=*\Longleftrightarrow P_s\simeq F'\Longleftrightarrow P_s(X)\neq\varnothing\Longleftrightarrow s\in p\bigl(\Gamma(X,F)\bigr)。
$$

我们的目标是构造拟凝聚层上同调群的一般理论。我们希望对于概形 $X$ 和拟凝聚层 $M$，存在 $\mathcal O_X(X)$-模 $H^i(X,M)$（对所有 $i\geq0$），满足：

0. $H^0(X,M)=\Gamma(X,M)$；

1. 对每个短正合列
   $$
   0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow0，
   $$
   都有上同调群的长正合列
   $$
   0\longrightarrow H^0(X,M')\longrightarrow H^0(X,M)\longrightarrow H^0(X,M'')\longrightarrow H^1(X,M')\longrightarrow H^1(X,M)\longrightarrow H^1(X,M'')\longrightarrow\cdots。
   $$

2. 该理论在某种函子性意义下是极小的。

这个极小性条件大致意味着：给定另一个满足条件 1 和 2 的理论 $\widetilde H^i$，我们希望对所有概形 $X$ 和拟凝聚层 $M$ 得到典范单射
$$
H^i(X,M)\hookrightarrow\widetilde H^i(X,M)。
$$

我们已经看到 $H^1(X,M)$ 就是 $M$ 的所有扩张。于是可以定义
$$
\delta:H^1(X,M)\longrightarrow\widetilde H^1(X,M),\qquad\widetilde M\longmapsto\delta(1)，
$$
其中 $\delta$ 是定义 $\widetilde M$ 的映射
$$
\widetilde H^0(X,\mathcal O_X)=\Gamma(X,\mathcal O_X)\longrightarrow\widetilde H^1(X,M)。
$$
如果 $\delta(1)=0\in\widetilde H^1(X,M)$，则由 1 有 $1\in\operatorname{im}\widetilde H^0(X,M)=\Gamma(X,M)$，所以扩张分裂，因而在 $H^1(X,M)$ 中为零。于是这个赋值是单射。极小性条件 2 应当意味着
$$
\widetilde H^1(X,M)=H^1(X,M)。
$$

这只是一个更加一般的理论的特例。如果 $X$ 是任意拓扑空间（或者正如 Grothendieck 所偏好的，是一个拓扑斯），$F$ 是其上的阿贝尔群层，那么存在满足条件 0–2 的上同调群 $H^i(X,F)$；这里的极小性意味着，如果 $F$ 是内射层，则对所有 $i>0$ 有 $H^i(X,F)=0$。在代数拓扑中，若 $X$ 是 CW 复形且取常值层 $\mathbb Z$，这些 $H^i(X,\mathbb Z)$ 就是拓扑学家熟悉并喜爱的奇异上同调群。

**定义 8.5**：设 $X$ 是一个空间，$F$ 是阿贝尔群层。称 $F$ 是内射的，如果对所有单射
$$
F\hookrightarrow\widetilde F
$$
（其中 $\widetilde F$ 也是阿贝尔群层），都存在截面 $s:\widetilde F\to F$，使
$$
s\circ i=\operatorname{id}_F。
$$

**备注 8.6**：$F$ 是内射的，当且仅当从 $X$ 上的阿贝尔群层范畴到阿贝尔群范畴的函子 $\operatorname{Hom}(-,F)$ 是正合的。

事实上，如果
$$
0\longrightarrow G'\longrightarrow G\longrightarrow G''\longrightarrow0
$$
正合，则 $\operatorname{Hom}(-,F)$ 总是左正合。因此，为了证明 $\operatorname{Hom}(G,F)\to\operatorname{Hom}(G',F)$ 是满射，取 $f:G'\to F$，并令
$$
F\hookrightarrow\widetilde F:=(F\oplus G)/G'
$$
为自然单射。如果 $F$ 内射，则这个单射分裂，从而得到一个把 $f$ 限制到 $G'$ 的映射 $G\to F$。

反过来，考察正合列
$$
0\longrightarrow F\longrightarrow\widetilde F\longrightarrow\widetilde F/F\longrightarrow0。
$$

**命题 8.7**：设
$$
0\longrightarrow F'\longrightarrow F\longrightarrow F''\longrightarrow0
$$
是 $X$ 上阿贝尔群层的正合列，且 $F'$ 是内射的，则
$$
0\longrightarrow\Gamma(X,F')\longrightarrow\Gamma(X,F)\longrightarrow\Gamma(X,F'')\longrightarrow0
$$
正合。

*证明*：考虑 $F'\to F$。由内射性，有一个分裂 $s:F\to F'$，因此
$$
F\simeq F'\oplus F''，
$$
结论成立。$\square$

接下来要说明，在 $X$ 上的阿贝尔群层范畴中有足够多的内射对象。读者将在下面看到为什么需要这个结论。

**定理 8.8（足够多的内射对象）**：设 $X$ 是一个空间，$F$ 是一个阿贝尔群层，则存在一个单射
$$
F\hookrightarrow\widetilde F
$$
使 $\widetilde F$ 是内射层。

**备注 8.9**：这非常有用，而且基本上告诉了我们想做什么。给定 $F$，我们希望计算 $H^i(X,F)$，于是把 $F$ 嵌入内射层 $\widetilde F$。由短正合列
$$
0\longrightarrow F\longrightarrow\widetilde F\longrightarrow\widetilde F/F\longrightarrow0
$$
的上同调长正合列，得到
$$
0=H^i(X,\widetilde F)\longrightarrow H^i(X,\widetilde F/F)\longrightarrow H^{i+1}(X,F)\longrightarrow H^{i+1}(X,\widetilde F)=0。
$$
我们知道如何通过显式计算得到 $H^1(X,F)$，而可以通过计算 $H^i(X,\widetilde F/F)$ 来计算 $H^{i+1}(X,F)$，再对商层 $\widetilde F/F$ 重复同样过程。归纳地，我们就能计算 $F$ 的所有层上同调群。

*证明*：先考虑 $X=*$ 的情形，此时 $F$ 只是一个阿贝尔群 $M$。已知存在内射阿贝尔群 $\widetilde M$ 以及单射 $M\hookrightarrow\widetilde M$，下一讲将重新证明这一点。

一般地，对每个 $x\in X$ 选择单射 $F_x\hookrightarrow\widetilde M_x$，其中 $\widetilde M_x$ 都是内射阿贝尔群。令 $i_x:\{x\}\hookrightarrow X$ 是点的包含，并置
$$
\widetilde F=\prod_{x\in X}(i_x)_*\widetilde M_x。
$$
由给定的单射 $i_x^*F=F_x\hookrightarrow\widetilde M_x$ 的伴随映射得到一族映射 $F\to(i_x)_*\widetilde M_x$，从而定义映射 $F\to\widetilde F$。它显然是单射，因为可以在茎上检验；下面的引理将说明 $\widetilde F$ 是内射层。$\square$

**引理 8.10**：设 $f:Y\to X$ 是空间的映射。

1. 任意多个内射对象的积仍是内射的。
2. 如果 $F$ 在 $Y$ 上是内射的，则 $f_*F$ 在 $X$ 上是内射的。

*证明*：对于第 1 部分，取 $Y$ 上的层 $F_i$（$i\in I$），并注意
$$
\operatorname{Hom}\left(-,\prod_iF_i\right)\simeq\prod_i\operatorname{Hom}(-,F_i)，
$$
它是正合函子的积，因而正合。

对于第 2 部分，有
$$
\operatorname{Hom}(-,f_*F)\simeq\operatorname{Hom}(f^*(-),F)，
$$
由于 $f^*$ 是正合的（在茎上很容易检验），且 $F$ 是内射的，故该函子正合。

更一般地，具有正合左伴随的函子保持内射对象（见脚注 19）。$\square$
