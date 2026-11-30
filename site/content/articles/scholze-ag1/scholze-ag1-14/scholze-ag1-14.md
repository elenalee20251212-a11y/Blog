---
title: "代数几何 I 14：克鲁尔维数与（预）代数簇"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-14
category: mathematics/algebraic-geometry/scholze-ag1
order: 14
---

# 14. 克鲁尔维数与（预）代数簇（2016-12-06）

今天首先要证明的定理，是对我们当前维数定义的一次现实检验。

**定理 14.1**：设 $X=\operatorname{Spec}A$，其中 $A$ 是某个域 $k$ 上的有限生成代数；给定 Noether 规范化给出的映射

$$
k[X_1,\ldots,X_n]\hookrightarrow A，
$$

即一个有限单射，则

$$
\dim X=n。
$$

为了证明这个定理，我们将给出几个定义并证明一些引理。最后，这个定理的证明将看起来只是平凡的交换代数。

**定义 14.2**：映射 $\varphi:A\to B$ 称为整的，如果对所有 $b\in B$，都存在 $m\in\mathbb N$ 以及 $a_0,\ldots,a_{m-1}\in A$，使得

$$
b^m+\varphi(a_{m-1})b^{m-1}+\cdots+\varphi(a_0)=0。
$$

**引理 14.3**：设 $\varphi:A\to B$ 是环的单射整映射，则

$$
\dim\operatorname{Spec}A=\dim\operatorname{Spec}B。
$$

*证明*：证明使用交换代数中所谓的“Going-Up 定理”。

**定理 14.4（Going-Up 定理）**：设 $\varphi:A\to B$ 是环的整映射。

1. 如果 $\mathfrak q\subseteq B$ 是素理想，且 $\mathfrak p=\varphi^{-1}(\mathfrak q)$，那么对给定的 $\mathfrak p\subseteq\mathfrak p'\subseteq A$，存在包含 $\mathfrak q$ 的 $B$ 的素理想 $\mathfrak q'$，使得

   $$
   \mathfrak p'=\varphi^{-1}(\mathfrak q')；
   $$

2. 如果 $\mathfrak q_1,\mathfrak q_2$ 是 $B$ 的两个素理想，且

   $$
   \varphi^{-1}(\mathfrak q_1)=\varphi^{-1}(\mathfrak q_2)，
   $$

   则 $\mathfrak q_1\not\subseteq\mathfrak q_2$ 且 $\mathfrak q_2\not\subseteq\mathfrak q_1$；
3. 如果 $\varphi$ 是单射，则诱导的谱映射是满射。

*证明*：证明可见 Atiyah–Macdonald [1，定理 5.11，第 62 页]。

注意，第 3 部分来自以下两点：首先，诱导映射是支配的（$A$ 的所有极小素理想都是 $B$ 中素理想的收缩）；其次，第 1 部分说明所有素理想都是 $B$ 中素理想的收缩。

回到证明。先证明 $\dim\operatorname{Spec}B\leq\dim\operatorname{Spec}A$。若

$$
\mathfrak q_0\subsetneq\mathfrak q_1\subsetneq\cdots\subsetneq\mathfrak q_n
$$

是 $\operatorname{Spec}B$ 中的任意链，令 $\mathfrak p_i=\varphi^{-1}(\mathfrak q_i)$，则在 $\operatorname{Spec}A$ 中得到链

$$
\mathfrak p_0\subseteq\mathfrak p_1\subseteq\cdots\subseteq\mathfrak p_n。
$$

根据定理 14.4 的第 2 部分，这些包含实际上是严格的，因此

$$
\dim\operatorname{Spec}B\leq\dim\operatorname{Spec}A。
$$

为了证明反向不等式，取 $\operatorname{Spec}A$ 中的链

$$
\mathfrak p_0\subsetneq\mathfrak p_1\subsetneq\cdots\subsetneq\mathfrak p_n。
$$

定理 14.4 的第 3 部分告诉我们，存在 $B$ 中的 $\mathfrak q_0$，使 $\varphi^{-1}(\mathfrak q_0)=\mathfrak p_0$。定理 14.4 的第 1 部分给出 $\operatorname{Spec}B$ 中的一个链

$$
\mathfrak q_0\subsetneq\mathfrak q_1\subsetneq\cdots\subsetneq\mathfrak q_n
$$

且 $\varphi^{-1}(\mathfrak q_i)=\mathfrak p_i$；再次使用第 2 部分可知这些包含是严格的。

*定理 14.1 的证明*：由刚证明的引理，可以假设 $A=k[X_1,\ldots,X_n]$。再将该引理应用于诱导的包含映射

$$
k[X_1,\ldots,X_n]\hookrightarrow\overline k[X_1,\ldots,X_n]，
$$

其中右侧是 $k$ 的代数闭包，就可以假设 $k$ 也是代数闭域。现在只需证明

$$
\dim\mathbb A_k^n=n，
$$

这正是我们一直希望成立的结论。与本讲前面的许多内容一样，它将由下面的定义与定理得到。

**定义 14.5**：如果对所有素理想 $\mathfrak p\subseteq\mathfrak q\subseteq A$，任意链

$$
\mathfrak p\subsetneq\mathfrak p_1\subsetneq\cdots\subsetneq\mathfrak q
$$

都有相同的长度，则称环 $A$ 是串链的（catenary）。

实际上，几乎每个 Noether 环都是串链的。虽然确实存在反例，但数学家花了相当长时间才找到反例。

**定理 14.6**：如果 $A$ 是域或 Dedekind 域上的有限生成代数，则 $A$ 是串链的。串链环的所有局部化仍然是串链的。

如果 $A$ 是串链环，则 $\dim A$ 是所有如下 $n=n(\mathfrak p,\mathfrak q)$ 的最大值，其中 $\mathfrak p$ 是极小素理想，$\mathfrak q$ 是极大理想。将这个观察应用于 $A=k[X_1,\ldots,X_n]$（其中 $k$ 是代数闭域），由 Hilbert 零点定理，所有极大理想都形如

$$
(X_1-a_1,\ldots,X_n-a_n)，\qquad a_i\in k。
$$

经过坐标变换，可以假设所有 $a_i=0$，于是构造出链

$$
(0)\subsetneq(X_1)\subsetneq\cdots\subsetneq(X_1,\ldots,X_n)。
$$

为了证明这是极大链，假设可以在链中加入某个素理想 $\mathfrak p\subseteq A$，使

$$
(X_1,\ldots,X_{i-1})\subsetneq\mathfrak p\subsetneq(X_1,\ldots,X_i)。
$$

可以将 $A$ 替换为

$$
A/(X_1,\ldots,X_{i-1})=k[X_i,\ldots,X_n]，
$$

因此不妨假设上式中的 $i=1$。这意味着 $\mathfrak p\subseteq k[X_1,\ldots,X_n]$ 是包含于 $(X_1)$ 中的素理想。如果 $f\in\mathfrak p$，则可以写成

$$
f=X_1^ng，
$$

其中 $g\notin(X_1)$。由于 $X_1\notin\mathfrak p$ 且 $\mathfrak p$ 是素理想，我们看到 $g\in\mathfrak p\subseteq(X_1)$，这与 $g\notin(X_1)$ 矛盾。

现在进入更具几何色彩的部分。下面整讲都令 $k$ 为代数闭域。

**定义 14.7**：$k$ 上的预代数簇，是一个在 $k$ 上有限型的约化（定义 8.1）、不可约（定义 3.7）概形。代数簇是同时满足分离条件的预代数簇。[^22]

**备注 14.8**：关于这些定义，先作几点说明。

1. 这听起来像是在说，代数簇是概形中非常特殊的一类，其精确的定义是人为的。某种意义上这确实如此，而且我们也不会把重点放在代数簇上；
2. $k$ 上的不可约仿射代数集范畴满忠实地嵌入 $k$ 上的（预）代数簇范畴，映射为

   $$
   V(I)\subseteq\mathbb A_k^n\longmapsto\operatorname{Spec}(k[X_1,\ldots,X_n]/I)，
   $$

   其中 $I\subseteq k[X_1,\ldots,X_n]$ 是根理想；
3. 设 $X$ 是一个预代数簇，则 $X$ 的维数可以重新定义为不可约闭子集链

   $$
   \{x\}\subsetneq Z_1\subsetneq\cdots\subsetneq Z_n=X
   $$

   的最大长度。可以将其约化到 $X=\operatorname{Spec}A$ 的情形；这来自 $\operatorname{Spec}A$ 的点是 $A$ 的素理想，而它们是 $\operatorname{Spec}A$ 的不可约闭子集，这一点已在命题 3.10 中证明。

**定义 14.9**：如果对 $X$ 中的每个非空开集 $U$，$\mathcal O_X(U)$ 都是整环，则称概形 $X$ 是整的。

这实际上只是用一个新词来描述概形既约化又不可约的情形。

**命题 14.10**：概形 $X$ 是约化且不可约的，当且仅当 $X$ 是整的。

**备注 14.11**：这不是一个局部条件。令 $A=k\times k$，则 $A$ 不是整环，但

$$
\operatorname{Spec}A=\operatorname{Spec}k\amalg\operatorname{Spec}k，
$$

而 $k$ 是整环。

*证明*：先假设对所有非空 $U=\operatorname{Spec}A\subseteq X$，$A$ 都是整环。于是所有这样的 $A$ 都是约化的，因此 $X$ 是约化的。如果 $X$ 不可约，则存在一对非空开子集 $U,V\subseteq X$，使 $U\cap V=\varnothing$。不妨令 $U$ 与 $V$ 都是仿射的；但此时 $U\cup V=U\amalg V$ 是仿射的，并且

$$
\mathcal O_X(U\amalg V)=\mathcal O_X(U)\times\mathcal O_X(V)。
$$

这个环有零因子，矛盾。

反过来，假设 $X$ 约化且不可约，并考察 $X$ 中的非空仿射开集 $\operatorname{Spec}A$。这些假设说明 $\operatorname{Spec}A$ 约化且不可约。不妨再次令 $X=\operatorname{Spec}A$，于是 $X$ 约化意味着 $A$ 是约化环。现在取 $f,g\in A$，使 $fg=0$，则

$$
V(f)\cap V(g)=V(fg)=\operatorname{Spec}A，
$$

所以

$$
D(f)\cap D(g)=\varnothing。
$$

由于 $X$ 不可约，$D(f)=\varnothing$ 或 $D(g)=\varnothing$。因此 $f$ 或 $g$ 是幂零元；但 $A$ 是约化的，所以 $f=0$ 或 $g=0$。

（预）代数簇相对于概形有什么优点？

**备注 14.12（（预）代数簇的优点）**：给定 $k$ 上的预代数簇 $X$（回忆 $k$ 是代数闭域），则 $X(k)\subseteq X$ 是闭点子集，并且从 $k$ 上预代数簇到集合的函子

$$
X\longmapsto X(k)
$$

是忠实的。对于仿射预代数簇，我们在第一讲中看到了这一点；但对概形它可能失败。例如，令

$$
Y=\operatorname{Spec}k[t]，\qquad X=\operatorname{Spec}k[\varepsilon]/\varepsilon^2。
$$

有两个映射 $X\to Y$，分别由 $t\mapsto\varepsilon$ 与 $t\mapsto0$ 给出。在 $k$-值点上，$X(k)=\{*\}\to Y(k)=k$，两个映射都把 $*$ 送到 $0\in k$。第一个映射以某种方式记住了点 $*$ 的切向方向，而第二个映射没有记住。

**备注 14.13（概形的优点）**：不过，概形有一些更好的范畴性质。例如，一般而言预代数簇不存在纤维积。概形在追踪与退化行为有关的有趣信息方面优于（预）代数簇，例如概形不是约化的情形。我们经常会遇到一些不能用代数簇谈论的概形性质，例如第 18、19 讲中的赋值定理。

**例 14.14**：考虑

$$
\mathbb A_k^1\cong\operatorname{Spec}k[x,t]/(x^2-t)\longrightarrow\operatorname{Spec}k[t]\cong\mathbb A_k^1，
$$

其中 $k$ 是特征不等于 $2$ 的代数闭域。对 $t\mapsto a\ne0\in k$ 的纤维为

$$
\operatorname{Spec}k[x]/(x^2-a)=\operatorname{Spec}k\amalg\operatorname{Spec}k，
$$

它表示两个点 $x=\pm\sqrt a$。对 $t\mapsto0\in k$ 的纤维为

$$
\operatorname{Spec}k[x]/(x^2)，
$$

这是一个单点（回忆，单点还带有一个切向方向），但注意

$$
\dim_k k[x]/(x^2)=2。
$$

因此 $t=0$ 上的纤维仍然记住了它一般有两个点；它记住了重数。

这个重数陈述可以用下面的经典定理非常漂亮地表述。

**定理 14.15（Bézout 定理）**：设 $f,g\in k[x,y,z]$ 是次数分别为 $d$ 与 $e$ 的齐次多项式，并且没有公共不可约因子，则 $f$ 与 $g$ 的交点重数为 $de$。

用概形理论的语言，可以说

$$
f\in\mathcal O_{\mathbb P_k^2}(d)(\mathbb P_k^2)，\qquad g\in\mathcal O_{\mathbb P_k^2}(e)(\mathbb P_k^2)，
$$

并且有闭子概形 $V(f),V(g)\subseteq\mathbb P_k^2$。这里注意

$$
V(f)(k)=\{[x,y,z]\in\mathbb P_k^2\mid f(x,y,z)=0\}。
$$

$V(f),V(g)\subseteq\mathbb P_k^2$ 都是一维的，而 $V(f)\cap V(g)$ 一般是零维的。

**引理 14.16**：如果 $X$ 是 $k$ 上有限型的零维概形，则

$$
X=\operatorname{Spec}A，
$$

其中 $A$ 是有限维 $k$-代数。

我们将在第 20 讲证明这个引理！现在令

$$
V(f)\cap V(g)=\operatorname{Spec}A。
$$

那么 Bézout 定理的概形理论版本说明

$$
\dim_kA=de。
$$

**例 14.17**：这里总应当考虑一些低维例子。例如，两条直线通常只交于一点（如果它们平行，则在无穷远处交于一点），而一条直线与一条圆锥曲线有两个一般交点，按重数计算。

[^22]: 我们将在下一讲的定义 18.2 中看到分离的定义。
