---
title: "代数几何 II 7：光滑性在源上局部"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-07
category: mathematics/algebraic-geometry/scholze-ag2
order: 7
---

# 7. 光滑性在源上局部

回顾上周的三个重要结果：命题 5.14、Jacobi 判别法 6.4，以及我们的光滑性判别法——定理 6.12。今天讨论两件事：第一是 Noether 逼近；第二是讨论为什么证明光滑性是概形映射在源上局部的性质会很困难。在命题 6.12 的证明中，我们讨论了如果 $f:X\to S$ 光滑且 $S$ 是 Noether 概形，那么 $f$ 平坦。为了消除 Noether 假设，我们使用下面构成一个一般小技巧的论证。

不妨考虑
$$
X=\operatorname{Spec}A\longrightarrow S=\operatorname{Spec}R，
$$
并且 $A$ 是有限呈示（因而是 Noether）的 $R$-代数。其思想是把任意环 $R$ 写成有限生成 $\mathbb Z$-代数 $R_i$ 的滤过余极限，然后任意有限呈示结构（模、代数、概形……）都已经定义在某个 $R_i$ 上（因为它由有限份数据定义）。下面两个引理及随后的例子更精确地表达了这一思想。

**引理 7.1**：设 $R$ 是一个环，则 $R$ 是有限生成 $\mathbb Z$-代数 $R_a$ 的滤过余极限。

*证明*：写成
$$
R=\mathbb Z[X_i\mid i\in I]/(f_j\mid j\in J)，
$$
其中 $I,J$ 是任意的（可能无限的）集合。对每个有限子集 $I'\subseteq I$，令 $J'\subseteq J$ 为所有满足 $f_j\in\mathbb Z[X_i\mid i\in I']$ 的 $j$ 的集合。置
$$
R_{I'}=\mathbb Z[X_i\mid i\in I']/(f_j\mid j\in J')，
$$
这是某个有限生成的 $\mathbb Z$-代数。这些 $R_{I'}$ 构成一个滤过系统，并且
$$
R=\varinjlim_{\substack{I'\subseteq I\\\text{有限}}}R_{I'}。
$$

**引理 7.2**：设 $R_i$（$i\in I$）是某个滤过系统的环，$R$ 是其余极限，且 $A$ 是有限呈示的 $R$-代数。则存在某个 $i\in I$ 以及有限呈示的 $R_i$-代数 $A_i$，使
$$
A=A_i\otimes_{R_i}R。
$$

*证明*：我们知道
$$
A=R[X_1,\ldots,X_n]/(f_1,\ldots,f_m)，
$$
其中 $f_j\in R[X_1,\ldots,X_n]$，并且它们只涉及 $R$ 中有限多个元素。这意味着存在某个 $i$，使得 $f_j$ 是某个
$$
f_{j,i}\in R_i[X_1,\ldots,X_n]
$$
的像。于是置
$$
A_i=R_i[X_1,\ldots,X_n]/(f_{1,i},\ldots,f_{m,i})，
$$
即得结论。$\square$

我们的总体问题于是可以表述为：如果 $A$ 作为 $R$-代数具有某个性质，那么 $A_i$（在充分增大 $i$ 后）是否也具有这个性质？

例如，假设我们知道在 Noether 概形上光滑性蕴含平坦性，那么看看它如何在一般情形中成立。

**光滑性蕴含平坦性**：不妨取 $X=\operatorname{Spec}A\to S=\operatorname{Spec}R$，并写成
$$
R=\varinjlim_{a\in I}R_a，
$$
其中 $R_a$ 是 Noether 环的滤过余极限。现在使用 Jacobi 判别法，于是 $X$ 上局部地有
$$
A=R[X_1,\ldots,X_n]/(g_1,\ldots,g_m)，
$$
其中 $m\leq n$，并考察数值
$$
\Delta=\det\left(\frac{\partial g_i}{\partial X_j}\right)_{j=1,\ldots,n,\ i=1,\ldots,m}\in A^\times，
$$
其中所取矩阵是 Jacobi 矩阵的一个子式。于是存在 $a\in I$ 以及
$$
g_{1,a},\ldots,g_{m,a}\in R_a[X_1,\ldots,X_n]
$$
映到 $g_1,\ldots,g_m$，使得
$$
A_a=R_a[X_1,\ldots,X_n]/(g_{1,a},\ldots,g_{m,a})。
$$
然后，Jacobi 判别法的反方向告诉我们，存在
$$
\Delta_a=\det\left(\frac{\partial g_{i,a}}{\partial X_j}\right)_{i,j=1,\ldots,m}\in A_a，
$$
它在典范映射 $A_a\to A$ 下映到 $\Delta$。由于
$$
A=\varinjlim_{a'\geq a}A_{a'}
$$
（使用通常的共终性论证），可知对某个足够大的 $a'$，$\Delta_a$ 变为可逆。必要时将 $a$ 换成 $a'$，则 $A_a$ 在 $R_a$ 上光滑；Noether 情形告诉我们 $A_a$ 在 $R_a$ 上平坦；于是
$$
A=A_a\otimes_{R_a}R
$$
在 $R$ 上平坦。

在定理 6.12 的证明开头，我们简短地把结果归约到 Noether 情形；但上面的方法适用于更一般的情形。现在转而理解为什么（形式）光滑性是源上（目标上）局部的。

这里不证明的唯一一部分，是命题 4.6 后提到的 Raynaud–Gruson 定理。

**定理 7.3**：设 $A$ 是一个环，$M$ 是一个 $A$-模。则 $M$ 是投射模，当且仅当存在 $\operatorname{Spec}A=\bigcup_iD(f_i)$ 的一个覆盖，使得所有
$$
M[f_i^{-1}]
$$
都是 $A[f_i^{-1}]$-投射模。

注意，这里对 $M$ 没有有限性假设；证明中最困难、最微妙的部分正是这一点。这与我们的目标有关，因为对于 $f:X=\operatorname{Spec}A\to S=\operatorname{Spec}R$，$f$ 光滑蕴含 $\Omega^1_{A/R}$ 是投射 $A$-模（命题 6.1）。

现在设 $f:X\to S$ 是概形态射，存在开覆盖 $X=\bigcup_iU_i$，其中 $U_i=\operatorname{Spec}A_i$，并且所有限制 $f|_{U_i}$ 都形式光滑（因而 $\Omega^1_{A_i/S}$ 是投射 $A_i$-模）。假设给定如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0"] \arrow[d,hook,"i"'] & X \arrow[d,"f"] \\
T \arrow[r] \arrow[ur,dashed,"u" description] & S
\end{tikzcd}
```
其中 $i:T_0\hookrightarrow T$ 是一个闭浸入，$T$ 是仿射概形，相应的理想子层 $I$ 满足 $I^2=0$。

由于 $U_i\subseteq X$ 是开集，$T_{i,0}\subseteq T_0$（即 $u_0$ 在 $U_i$ 下的原像）也是开集。注意 $|T|=|T_0|$，这意味着我们的提升将在开子概形 $T_i\subseteq T$ 上进行。我们知道局部地存在提升 $u_i:T_i\to X$，但它们在交集上未必相容。这引出了扭子层的定义。

**定义 7.4**：回顾扭子的局部和整体定义。

1. 设 $G$ 是一个群。一个 $G$-扭子是一个带有作用 $G\times P\to P$ 的集合 $P$，满足 $P$ 非空且该作用是单纯传递的；也就是说，对每个 $p\in P$，映射
   $$
   G\longrightarrow P,\qquad g\longmapsto gp
   $$
   是双射。
2. 设 $T$ 是一个空间，$G$ 是 $T$ 上的群层。一个 $G$-扭子是一个层 $P$，带有作用 $G\times P\to P$，满足 $P$ 的所有茎都非空，并且对每个开集 $U\subseteq T$ 及每个 $p\in P(U)$，映射
   $$
   G(U)\longrightarrow P(U),\qquad g\longmapsto gp
   $$
   是同构。

**例 7.5**：设 $T$ 是通常的 Möbius 带，$G=\mathbb Z/2\mathbb Z$ 是常值层，$P$ 是 $T$ 的局部定向层。注意 $P(T)=\varnothing$，但局部截面构成 $\mathbb Z/2\mathbb Z$，并带有传递的 $\mathbb Z/2\mathbb Z$-作用。

**命题 7.6**：设 $T$ 是一个仿射概形，并令 $P$ 为如下定义的层：
```tikz {embedFontCss=true}
\begin{tikzcd}
V_0 \arrow[r,"u_0|_{V_0}"] \arrow[d,hook] & X \arrow[d,"f"] \\
V \arrow[r] & S
\end{tikzcd}
```
对每个开集 $V$，$P(V)$ 是上图中 $u_0|_{V_0}$ 的所有提升所成的集合。则 $P$ 是如下群层作用下的扭子：
$$
G=\mathcal{H}om_{T_0}(u_0^*\Omega^1_{X/S},I)，
$$
其中 $I$ 是与 $T_0\hookrightarrow T$ 相关的理想子层。

*证明*：先定义作用。令 $u_V:V\to X$ 是一个局部提升，且令
$$
\varphi\in\operatorname{Hom}_V\bigl(u_{0}^*\Omega^1_{X/S}|_{V_0},I|_{V_0}\bigr)，
$$
则可以构造提升 $u|_V+\varphi$；这里使用引理 5.1，即所有提升都可以用一个提升和导数来分类。这个分类也说明，给定一个截面 $u_V$，就得到所需的双射。由于 $P(T_i)\neq\varnothing$（$f$ 限制到各个 $U_i$ 上形式光滑），$P$ 的所有茎也都非空。$\square$

**定义 7.7**：设 $T$ 是拓扑空间，$G$ 是群层，则
$$
H^1(T,G)=\{G\text{-torsors }P\}/\text{isomorphism}
$$
可以识别为 $H^1(T,G)$，即以 $G$ 为系数的第一上同调；一般说来它只是一个集合。

注意，$H^1(T,G)$ 中有一个特别的元素 $*\in H^1(T,G)$，由平凡 $G$-扭子给出，即 $G$ 本身带左乘作用。因此 $H^1(T,G)$ 实际上是一个带基点的集合。

**备注 7.8**：此外，$P(T)\neq\varnothing$ 等价于 $P\simeq G$，因而 $[P]=*\in H^1(T,G)$。一个方向是显然的，因为 $G(T)\neq\varnothing$；反过来，如果 $p\in P(T)$，则可以定义
$$
G\longrightarrow P,\qquad g\longmapsto gp，
$$
按照定义它是同构。

我们的目标是证明
$$
[P]=*\in H^1\bigl(T,\mathcal{H}om_{T_0}(u_0^*\Omega^1_{X/S},I)\bigr)。
$$
只需证明这个第一上同调群实际上只是一个点。

*证明*：有
$$
u_0^*\Omega^1_{X/S}|_{T_{i,0}}=(u_0|_{T_{i,0}})^*\Omega^1_{U_i/S}，
$$
其中 $\Omega^1_{U_i/S}$ 都是投射 $A_i$-模，因此整个对象在 $T_0$ 上是投射的。定理 7.3 现在蕴含
$$
u_0^*\Omega^1_{X/S}=\widetilde M，
$$
其中 $M$ 是某个投射的 $A/I$-模。

于是可以把问题归约为下面的命题。

**命题 7.9**：设 $T=\operatorname{Spec}A$ 是一个仿射概形（严格说来，沿用上面的记号，$T_0=\operatorname{Spec}(A/I)$），$M$ 是一个投射 $A$-模，$N$ 是一个 $A$-模。记 $\widetilde M=\mathcal M$、$\widetilde N=\mathcal N$，则
$$
H^1\bigl(T,\mathcal{H}om_{\mathcal O_T}(\mathcal M,\mathcal N)\bigr)=\{*\}。
$$

注意，如果 $M$ 是有限秩的（通常确实如此），则上面的 Hom 层是拟凝聚的。

*证明*：我们看到 $M$ 是某个 $\bigoplus A$ 的直和因子，因此 $\mathcal M$ 是某个 $\bigoplus \mathcal O_T$ 的直和因子。这意味着
$$
\mathcal{H}om_{\mathcal O_T}(\mathcal M,\mathcal N)
$$
是
$$
\mathcal{H}om_{\mathcal O_T}\left(\bigoplus \mathcal O_T,\mathcal N\right)\simeq\prod\mathcal N
$$
的直和因子。

于是得到如下单射列：
$$
H^1\bigl(T,\mathcal{H}om_{\mathcal O_T}(\mathcal M,\mathcal N)\bigr)\hookrightarrow H^1\left(T,\prod\mathcal N\right)\hookrightarrow\prod H^1(T,\mathcal N)，
$$
其中最后一个单射需要使用由扭子定义的 $H^1$，并作一点论证。因此，整个问题归约为如下关于层上同调的问题。

**命题 7.10**：设 $A$ 是一个环，$N$ 是一个 $A$-模，$\mathcal N=\widetilde N$ 是 $T=\operatorname{Spec}A$ 上的拟凝聚层，则
$$
H^1(T,\mathcal N)=\{*\}。
$$

我们将在下一讲证明上述命题（见命题 8.1），并且在系统地处理层上同调时证明更一般的结果（见第 12 讲定理 12.1）。
