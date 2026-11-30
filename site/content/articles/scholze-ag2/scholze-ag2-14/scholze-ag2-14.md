---
title: "代数几何 II 14：上同调中的有限性 II"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-14
category: mathematics/algebraic-geometry/scholze-ag2
order: 14
---

# 14. 上同调中的有限性 II

很快我们就要讨论 Serre 对偶、黎曼–罗赫定理、形式函数定理、Stein 分解和 Zariski 主定理；但首先必须完成有限性与底变换结果。上次我们证明了定理 13.1。上次没有澄清的一个关键计算是下面的引理。

**引理 14.1**：设 $I$ 是非空全序集，$M$ 是阿贝尔群。则
$$
0\longrightarrow M\longrightarrow\prod_{i\in I}M\longrightarrow\prod_{i_1<i_2}M\longrightarrow\cdots
$$
正合。

*证明*：令 $X$ 是一个点，并用点覆盖它，记为 $U_i$。由于 $I\neq\varnothing$，这确实是一个覆盖；上面的序列就是 $X$ 上常值层 $M$ 的 Čech 复形。我们知道这个空间的上同调除零次外都为零，因此这个 Čech 复形正合。$\square$

今天计划证明下面的定理。

**定理 14.2**：设 $f:X\to Y$ 是 Noether 概形之间的紧合态射，$F$ 是 $X$ 上的相干层。则对所有 $i\geq0$，$R^if_*F$ 都是相干的。

为准备这个定理，先证明如下命题。

**命题 14.3**：设 $f:X\to Y$ 是概形的 qcqs 态射，$F$ 是 $X$ 上的拟凝聚层。则 $R^if_*F$ 是拟凝聚的，并且对 $Y$ 中任意仿射开集 $V=\operatorname{Spec}B$，令 $U=f^{-1}(V)\subseteq X$，则
$$
(R^if_*F)(V)=H^i(U,F)。
$$

*证明*：回忆 $R^if_*F$ 是预层 $V\mapsto H^i(U,F)$ 的层化（见引理 11.2）。可以在 $Y$ 上局部工作，因此不妨假设 $Y=\operatorname{Spec}B$ 仿射。我们声称，对所有 $g\in B$，有
$$
H^i\bigl(f^{-1}(D(g)),F\bigr)=H^i(X,F)[g^{-1}]。
$$

一旦证明了这个断言，$D(g)\mapsto H^i(f^{-1}(D(g)),F)$ 就定义了拟凝聚层 $\widetilde{H^i(X,F)}$，从而
$$
R^if_*F=\widetilde{H^i(X,F)}，
$$
命题成立。

先假设 $X$ 分离。于是对任意非空 $J$，覆盖 $X$ 的仿射开集的交仍为仿射；记
$$
U_J=\bigcap_{j\in J}U_j。
$$
选取有限仿射开覆盖 $X=\bigcup_{i=1}^nU_i$。此时 $H^i(X,F)$ 由 Čech 复形 $C^\bullet(\{U_i\},F)$ 计算，其第 $k>0$ 项为
$$
\bigoplus_{J\subseteq\{1,\ldots,n\},\ |J|=k+1}F(U_J)。
$$
同时
$$
f^{-1}(D(g))=\bigcup_{i=1}^nf^{-1}(D(g))\cap U_i
$$
也是分离的，并且对非空 $J$，
$$
\bigcap_{i\in J}\bigl(U_i\cap f^{-1}(D(g))\bigr)=U_J\cap f^{-1}(D(g))
$$
仍是仿射。于是 $H^i(f^{-1}(D(g)),F)$ 由 Čech 复形 $C^\bullet(\{U_i\cap f^{-1}(D(g))\},F)$ 计算，其各项与上面的复形类似。事实上，二者满足
$$
C^\bullet(\{U_i\cap f^{-1}(D(g))\},F)=C^\bullet(\{U_i\},F)[g^{-1}]。
$$
由于局部化是正合的，断言成立。

现在考虑一般的 $X$，不再假设分离。仍可用仿射开集 $U_i$ 覆盖 $X$，但对非空 $J$，$U_J=\bigcap_{i\in J}U_i$ 可能不是仿射；不过它作为仿射概形的开子集是分离的。此时有两个谱序列，以及如下所示的它们之间的映射：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
E_1^{p,q}=\displaystyle\bigoplus_{|J|=p+1}H^q(U_J,F) \arrow[r,Rightarrow] \arrow[d] & H^{p+q}(X,F) \arrow[d] \\
(E_1^{p,q})'=\displaystyle\bigoplus_{|J|=p+1}H^q(U_J\cap f^{-1}(D(g)),F) \arrow[r,Rightarrow] & H^{p+q}(f^{-1}(D(g)),F)
\end{tikzcd}
```
由分离情形，我们知道
$$
H^q(U_J\cap f^{-1}(D(g)),F)=H^q(U_J,F)[g^{-1}]，
$$
所以
$$
(E_1^{p,q})'=E_1^{p,q}[g^{-1}]。
$$
利用局部化是正合的，可得对所有 $r\geq1$，即对谱序列的每一页，
$$
(E_r^{p,q})'=E_r^{p,q}[g^{-1}]。
$$
于是得到 $r=\infty$ 的情形；再利用谱序列的收敛性，得到
$$
H^j(f^{-1}(D(g)),F)=H^j(X,F)[g^{-1}]。
$$
断言成立，从而命题得证。$\square$

我们一直在尝试证明定理 14.2。由命题 14.3，已经知道这些高阶直接像是拟凝聚的，因此不妨取 $Y=\operatorname{Spec}A$。于是只需证明
$$
(R^if_*F)(Y)=H^i(X,F)
$$
是有限生成的 $A$-模。$f$ 为射影时，上次的定理 13.1 已经完成了证明。一般情形有两种方法。

第一种是使用 Chow 引理把问题归约到射影情形。然而这看起来有些取巧，因为这只是在作许多归约后计算 $H^q(\mathbb P^n_A,\mathcal O(-d))$。另一种方法是复几何中使用的 Cartan–Serre 论证；它使用一点泛函分析，依赖于下述命题的一个变体。

**命题 14.4**：如果 $V$ 是带有紧自同构的 Banach 空间，则 $V$ 是有限维的。

这个论证最初由 Kiehl 在 20 世纪 60 年代用于非阿基米德几何（例如 $p$-进数域上），Faltings 在 20 世纪 90 年代将其用于代数几何。其技巧是从 $\mathbb Z$ 底变换到 Laurent 级数环 $\mathbb Z((t))$，并使用可以放在这个环上的拓扑。

**例 14.5**：设 $X=\mathbb P^1_\mathbb C$ 是复流形，$F=\mathcal O_X$ 是结构层。可以选择两个好的开覆盖
$$
\mathbb P^1_\mathbb C=\bigcup_iU_i=\bigcup_iV_i，\qquad\overline{V_i}\subseteq U_i。
$$
两者都计算 $H^*(X,F)$；而 $U_i$ 与 $V_i$ 的包含给出复形映射
$$
C^\bullet(\{U_i\},F)\longrightarrow C^\bullet(\{V_i\},F)，
$$
它就是限制映射。复形的每一层都是 Banach 空间，并且每层的限制映射都是紧算子。然后使用命题 14.4 的一个类似命题：如果 $C^\bullet$ 和 $D^\bullet$ 是 Banach 空间复形，$f^\bullet:C^\bullet\to D^\bullet$ 是拟同构，且所有 $f^i$ 都是紧算子，那么两个复形的上同调通过 $f$ 同构，并且每个次数的上同调都是有限维的。

为了完成定理 14.2，我们采取 Chow 引理的路线。

**定理 14.6（Chow 引理）**：设 $f:X\to Y=\operatorname{Spec}A$ 是 Noether 概形的紧合映射，则存在某个 $f':X'\to Y$，它是射影的，以及一个紧合双有理映射 $g:X'\to X$，使
$$
f\circ g=f'，
$$
即下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}
X' \arrow[r,"f'"] \arrow[d,"g"'] & Y \\
X \arrow[ur,"f"']
\end{tikzcd}
```

为证明它，先回忆几个定义，包括定理中的一个形容词。

**定义 14.7**：概形的双有理映射是概形映射 $f:X\to Y$，满足存在 $Y$ 的某个开稠密子集 $V\subseteq Y$，使限制映射
$$
f|_{f^{-1}(V)}:f^{-1}(V)\longrightarrow V
$$
是同构。

回忆，给定概形映射 $f:X\to Y$，$f$ 的概形论像是 $Y$ 中使 $f$ 因子分解的最小闭子概形。当 $f$ qcqs 时，它可以识别为
$$
\operatorname{Spec}(\mathcal O_Y/I)，
$$
其中 $I$ 是 $\mathcal O_Y\to f_*\mathcal O_X$ 的核。

**定义 14.8**：开子概形 $U\subseteq X$ 称为概形论稠密的，如果包含 $U\hookrightarrow X$ 的概形论像等于 $X$。

这个定义的行为符合预期。

**引理 14.9**：设 $X,Y$ 都是概形，并且定义在另一个概形 $Z$ 上。设 $f,g:X\to Y$ 是 $Z$-概形上的映射，且 $Y\to Z$ 分离；如果 $U\subseteq X$ 是概形论稠密的，且 $f|_U=g|_U$，则 $f=g$。

*证明*：由于 $Y$ 在 $Z$ 上分离，$Y\hookrightarrow Y\times_ZY$ 是闭浸入。考虑
$$
(f,g):X\longrightarrow Y\times_ZY，
$$
并沿这个映射拉回对角，得到一个概形 $X'$ 以及闭映射 $X'\to X$。由于 $f$ 和 $g$ 在 $U$ 上相同，我们有 $U\hookrightarrow X'$，且它与 $U\hookrightarrow X$ 和闭浸入 $X'\hookrightarrow X$ 相容。因为 $U$ 在 $X$ 中概形论稠密，必有 $X'=X$，所以 $f$ 在整个 $X$ 上等于 $g$。$\square$

这些就是证明 Chow 引理所需的全部工具。

*定理 14.6 的证明*：很容易把问题归约到 $X$ 不可约。由于 $X$ Noether，可以写成
$$
X=\bigcup_{i=1}^nX_i，
$$
其中各 $X_i$ 不可约。注意，不交并映射 $\coprod_iX_i\to X$ 是紧合双有理映射，因为将它限制到
$$
X\setminus\bigcup_{i\neq j}(X_i\cap X_j)
$$
后是同构。因此可以把 $X$ 换成这个不交并，进而只考虑一个 $X_i$。于是设 $X$ 不可约。

由于 $X$ 不可约且 Noether，取有限仿射开覆盖 $X=\bigcup_{i=1}^nU_i$，并有开浸入
$$
U_i\hookrightarrow\mathbb A^{n_i}_A\hookrightarrow\mathbb P^{n_i}_A。
$$
令 $P_i\subseteq\mathbb P^{n_i}_A$ 为这些映射的概形论像。令
$$
U=\bigcap_{i=1}^nU_i，
$$
则有映射
$$
h:U\hookrightarrow(P_1\times_A\cdots\times_AP_n)\times_AX。
$$
它是开嵌入，因为它先经过 $U_1\times_A\cdots\times_AU_n\times_AX$，而每一步都是开浸入；它也是浸入，因为它先经过闭浸入，再经过开浸入。

令 $X'$ 为 $h$ 的概形论像，于是 $X'$ 是
$$
P_1\times_A\cdots\times_AP_n\times_AX
$$
中的闭子概形，且它在 $X$ 上是紧合的。因此 $g:X'\to X$ 是紧合的（事实上是射影的）。有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
U \arrow[r,hook] \arrow[dr,hook] & X' \arrow[d,"g"] \\
& X
\end{tikzcd}
```
并且 $U$ 在 $X'$ 中概形论稠密。我们声称这蕴含 $g$ 双有理。事实上，限制 $g$ 后有一个截面 $s:U\to g^{-1}(U)$；由于 $g$ 是紧合的，$s$ 是闭映射，因而 $s(U)$ 是闭的，并且
$$
U=s(U)=g^{-1}(U)。
$$

现在声称 $g:X'\to Y=\operatorname{Spec}A$ 是射影的。更确切地说，需要证明
$$
l:X'\hookrightarrow P_1\times_A\cdots\times_AP_n\times_AX\longrightarrow P_1\times_A\cdots\times_AP_n
$$
是闭浸入，因为后者再经过闭浸入
$$
P_1\times_A\cdots\times_AP_n\hookrightarrow\mathbb P_A^{n_1}\times_A\cdots\times_A\mathbb P_A^{n_n}
$$
，就可识别 $g$ 为射影映射。

注意，复合 $l$ 显然是紧合的，因为投影和闭浸入都是紧合的。因此只需证明它是局部闭浸入。令
$$
V_i=g^{-1}(U_i)\subseteq X'，
$$
它们作为集合覆盖 $X'$。限制到 $U\subseteq V_i$ 后，下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=large]
V_i \arrow[r] \arrow[d,hook] & U_i \arrow[d,hook] \\
P_1\times_A\cdots\times_AP_n\times_AX \arrow[r] & P_i
\end{tikzcd}
```
但由于 $U$ 在这些 $V_i$ 中概形论稠密，应用引理 14.9 可知该图严格交换。于是只需考虑 $i=1$，考察交换图
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
V_1 \arrow[r,hook,"\eta"] \arrow[dr,"\xi"'] & U_1\times_AP_2\times_A\cdots\times_AP_n\times_AU_1 \arrow[d,bend left=20] \\
& U_1\times_AP_2\times_A\cdots\times_AP_n \arrow[u,bend left=20,"\Delta"']
\end{tikzcd}
```
$\eta$ 是闭浸入，因为它由底变换定义；$\xi$ 也是闭浸入，因为图中 $U_1\to P_1$ 的映射是闭浸入。因此 $l$ 是局部闭浸入，证明完成。$\square$

现在终于可以证明定理 14.2。

*定理 14.2 的证明*：先为简单起见假设 $\dim X<\infty$，并对 $\dim X$ 作归纳。不妨假设结论对所有满足 $\dim\operatorname{supp}F<\dim X$ 的 $F$ 成立。

由 Chow 引理得到映射 $g:X'\to X$，它是紧合的且在某个开集 $U\subseteq X$ 上双有理；以及另一个映射 $f':X'\to Y$，它是射影的。这蕴含由定理 13.1，$H^i(X',g^*F)$ 是有限生成的 $A$-模。并有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
X' \arrow[r,"{(g,\operatorname{id})}"] \arrow[drr,"g"'] & X\times_AX' \arrow[r] \arrow[dr] & X\times_A\mathbb P^n_A=\mathbb P^n_X \arrow[d] \\
& & X
\end{tikzcd}
```
因此所有 $R^ig_*(g^*F)$ 都相干，并且当 $i>0$ 时在 $U$ 上为零，因为 $g$ 在 $U$ 上是同构。这意味着这些相干层集中在 $X\setminus U$ 上；由归纳假设，有限性结论在这里成立。

现在考虑谱序列
$$
E_2^{p,q}=H^p\bigl(X,R^qg_*(g^*F)\bigr)\Longrightarrow H^{p+q}(X',g^*F)，
$$
这里使用了 $R\Gamma(X,-)\circ Rg_*=R\Gamma(X',-)$ 在 $g^*F$ 上成立。谱序列的极限是有限生成 $A$-模；并且对 $q\geq1$，$E_2$ 页上的项是有限生成的。

于是得到一个谱序列，只有底行尚未知道是有限生成的。然而每个位置至多被来自谱序列中有限生成部分的有限多个微分击中。由于谱序列收敛到有限生成模，这说明底行也有限生成，即
$$
H^p(X,g_*g^*F)
$$
是有限生成的 $A$-模。

现在通过取核与余核得到短正合列
$$
0\longrightarrow G\longrightarrow F\longrightarrow g_*g^*F\longrightarrow G'\longrightarrow0。
$$
我们知道 $G$ 和 $G'$ 都集中在 $X\setminus U$ 上，所以由归纳假设有限性结论在它们上成立；上面的谱序列论证又说明它对 $g_*g^*F$ 成立。因此结论对 $F$ 成立。$\square$
