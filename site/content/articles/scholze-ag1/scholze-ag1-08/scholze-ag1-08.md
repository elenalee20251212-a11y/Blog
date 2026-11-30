---
title: "代数几何 I 8：概形值点与纤维积"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-08
category: mathematics/algebraic-geometry/scholze-ag1
order: 8
---

# 8. 概形值点与纤维积（2016-11-15）

给定一个概形 $X$，我们希望真正弄清楚对象 $X$ 是什么，并获得一些直观。对每个域 $k$，可以考察 $X(k)$，它定义为概形态射 $\operatorname{Spec}k\longrightarrow X$ 组成的集合，也称为 $X$ 的 $k$-值点。例如，如果 $X=\operatorname{Spec}\mathbb Z[X_1,\ldots,X_n]/(f_1,\ldots,f_m)$ , 则$$X(k)=\{x=(x_1,\ldots,x_n)\in k^n\mid f_1(x)=\cdots=f_m(x)=0\}$$

如果 $k=\mathbb R$ 或 $\mathbb C$，我们可以直接画出图像；但对任意域，只能满足于这个概念图景（毕竟，我们不就是数学家吗？）。这个 $k$-值点构造会丢失概形 $X$ 的相当多信息。例如，如果 $X=\operatorname{Spec}\mathbb Z[T]/\mathfrak p$ , 其中 $\mathfrak p\subseteq\mathbb Z[T]$ 是某个素理想，那么除非 $\mathfrak p$ 在 $k$ 中有解，否则 $X(k)=\varnothing$。仅知道所有域 $k$ 的 $X(k)$，远远不足以保留这些信息。

**定义 8.1**：如果对所有开集 $U\subseteq X$，环 $\mathcal O_X(U)$ 都是约化环（即 $f^m=0$ 当且仅当 $f=0$），则称概形 $X$ 是约化的。

**命题 8.2**：

1. 仿射概形 $X=\operatorname{Spec}A$ 是约化的，当且仅当 $A$ 是约化环；
2. 概形 $X$ 是约化的，当且仅当对所有仿射开集 $U=\operatorname{Spec}A\subseteq X$，环 $A$ 是约化的；这又等价于 $X$ 可以被约化仿射概形覆盖。

*证明*：

1. 如果 $A$ 是约化的，则对所有 $f\in A$，$A[f^{-1}]$ 都是约化的；如果 $U\subseteq X$ 是开子集，则存在 $f_i\in A$，使 $U=\bigcup_iD(f_i)$ , 由于 $\mathcal O_X$ 是层，有单射$$\mathcal O_X(U)\hookrightarrow\prod_i\mathcal O_X(D(f_i))=\prod_iA[f_i^{-1}]$$而约化环的乘积仍是约化的，所以 $\mathcal O_X(U)$ 是约化的。反过来，如果 $X=\operatorname{Spec}A$ 是约化的，则特别地 $\mathcal O_X(X)=A$ 是约化的。

2. 先假设 $X$ 是约化的, 若 $U=\operatorname{Spec}A$，则 $\mathcal O_X(U)=A$ 是约化的. 反过来, 若 $X$ 的一个仿射覆盖 $\{U_\alpha\}$ 中的所有 $\mathcal O_X(U_\alpha)$ 都是约化的, $U\subseteq U_\alpha$ ，那么显然 $\mathcal O_X(U)$ 是约化的；对于一般的 $U\subseteq X$，单射$$\mathcal O_X(U)\hookrightarrow\prod_\alpha\mathcal O_X(U\cap U_\alpha)$$说明 $\mathcal O_X(U)$ 是约化的。

正如可以典范的从任意交换环 $A$ 得到约化环（只需取 $A_{\mathrm{red}}=A/N$，其中 $N$ 是 $A$ 的幂零元组成的理想），也可以典范地约化一个概形。

**命题 8.3**：

1. 给定概形 $X=(|X|,\mathcal O_X)$，则 $X_{\mathrm{red}}=(|X|,\mathcal O_{X_{\mathrm{red}}})$ 是一个约化概形，其中 $\mathcal O_{X_{\mathrm{red}}}$ 定义为预层 $\mathcal O_{X,\mathrm{red}}^0$ 的层化，而该预层在开集 $U\subseteq X$ 上定义为 $\mathcal O_{X,\mathrm{red}}^0(U)=\bigl(\mathcal O_X(U)\bigr)_{\mathrm{red}}$ .

2. 如果 $X=\operatorname{Spec}A$ 是仿射概形，则$$X_{\mathrm{red}}=\operatorname{Spec}A_{\mathrm{red}}$$

3. 对任意约化概形 $Y$，有双射$$\operatorname{Hom}(Y,X_{\mathrm{red}})\longrightarrow\operatorname{Hom}(Y,X)$$这意味着 $X_{\mathrm{red}}$ 相对于 $X$ 具有与 $A_{\mathrm{red}}$ 相对于 $A$ 相同的（尽管对偶）泛性质。

*证明*：

1. 先证明2. 我们知道 $|\operatorname{Spec}A|$ 与 $|\operatorname{Spec}A_{\mathrm{red}}|$ 作为拓扑空间同胚. 此外, 对任意 $f\in A$，有 $\bigl(A[f^{-1}]\bigr)_{\mathrm{red}}=A_{\mathrm{red}}[\bar{f}^{-1}]$ , 这意味着$$\mathcal O^0_{\operatorname{Spec}A,\mathrm{red}}(D(f))=\mathcal O_{\operatorname{Spec}(A_{\mathrm{red}})}(D(f))$$因此 $(\mathcal O_{\operatorname{Spec}A})_{\mathrm{red}}=\mathcal O_{\operatorname{Spec}(A_{\mathrm{red}})}$ .

2. 再证明1. 如果 $U=\operatorname{Spec}A\subseteq X$ 是一个仿射开集，则$$(|U|,\mathcal O_{X_{\mathrm{red}}}|_U)=(|U|,\mathcal O_{U_{\mathrm{red}}})=\operatorname{Spec}A_{\mathrm{red}}$$其中最后一个等式来自第 2 部分。这说明 $\operatorname{Spec}A_{\mathrm{red}}$ 是 $X_{\mathrm{red}}$ 的仿射开集；取 $X$ 的一个仿射开覆盖，就得到 $X_{\mathrm{red}}$ 的一个约化仿射开覆盖。

3. 令 $Y$ 是一个约化概形，则对任意映射 $f:Y\to X$，层的映射 $f^{\flat}:\mathcal O_X\longrightarrow f_*\mathcal O_Y$ 唯一地经过 $\mathcal O_{X_{\mathrm{red}}}$ 分解。因此，对 $X$ 的所有开子集 $U$，有如下图表：
   ```tikz {embedFontCss=true}
   \begin{tikzcd}
   \mathcal{O}_X(U) \arrow[rr, "f^\flat(U)"] \arrow[dr] & & (f_* \mathcal{O}_Y)(U) = \mathcal{O}_Y(f^{-1}(U)) \\
   & \mathcal{O}_X(U)_{\mathrm{red}} = \mathcal{O}_{X,\mathrm{red}}^0(U) \arrow[ur, "\widetilde{f}(U)"'] &
   \end{tikzcd}
   ```
   这些分解 $\widetilde f(U)$ 由层化的泛性质粘合为唯一的映射 $Y\to X_{\mathrm{red}}$，它是一个概形态射。$\square$

上面的命题告诉我们，利用 $k$-值点无法区分一个概形及其相应的约化概形。不过，通过允许任意概形 $T$ 的 $T$-值点，可以挽救这一直观。

**例 8.4（构造）**：回忆，给定范畴 $\mathcal C$ 与对象 $S\in\mathcal C$，范畴 $\mathcal C/S$ 定义为：对象是形如 $A\to S$ 的对，态射 $f:A\to B$ 使下图交换。
```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[dr] \arrow[rr,"f"] && B \arrow[dl] \\
& S &
\end{tikzcd}
```
固定概形 $S$，对任意 $T\in\mathsf{Sch}$（概形范畴），定义 $X/S$ 的 $T$-值点为$$X_S(T)=\operatorname{Hom}_{\mathsf{Sch}/S}(T,X)$$上面的说法略显含糊；确切地说，$X_S(T)$ 是所有满足下图交换的概形态射 $f:T\to X$ 组成的集合：
```tikz {embedFontCss=true}
\begin{tikzcd}
T \arrow[dr] \arrow[rr,"f"] && X \arrow[dl] \\
& S &
\end{tikzcd}
``` 
由于 $\operatorname{Spec}\mathbb Z$ 是概形范畴中的终对象，如果取 $S=\operatorname{Spec}\mathbb Z$，就记为 $X(T)$，因为上面的交换图表变得无关紧要。如果 $Y=\operatorname{Spec}B$ 或 $S=\operatorname{Spec}C$，也可以写成$$X_S(Y)=X_C(Y)=X_C(B)=X_S(B)$$

这解释了我们之前把 $k$-值点记为 $X(k)$ 的记号。给定底概形 $S$ 以及任意 $X\in\mathsf{Sch}/S$，有函子$$X_S(-):(\mathsf{Sch}/S)^{\mathrm{op}}\longrightarrow\operatorname{Sets}，\qquad T\longmapsto X_S(T)$$我们可以利用 Yoneda 引理对它作出具体说明。

**引理 8.5（Yoneda 引理）**：设 $\mathcal C$ 是局部小范畴，[^15]则将 $X$ 送到 $\operatorname{Hom}_{\mathcal C}(-,X)$ 的函子$$\mathcal C\longrightarrow\operatorname{Fun}(\mathcal C^{\mathrm{op}},\mathsf{Set})$$是全忠实的。

> *证明*：实际上令 $F:\mathcal{C}^{\mathrm{op}}\to\operatorname{Sets}$ 是函子, 映射$$\operatorname{Hom}(h_X,F)\longrightarrow F(X)，\qquad\eta\longmapsto\eta_X(\operatorname{Id}_X)$$是关于 $X$ 与 $F$ 都自然的双射. 实际上 $\eta:h_X\to F$ 是自然变换要求 $\eta h_X(f^{\mathrm{op}})=F(f^{\mathrm{op}})\eta$ , 也就是 $\eta(gf)=F(f^{\mathrm{op}})\eta(g)$ , 但是 $f$ 取成 $g$ , $g$ 取成 $\mathrm{id}_X$ 就有 $\eta(g)=F(g^{\mathrm{op}})\eta(\mathrm{id}_X)$ ... $\square$

将 Yoneda 引理应用于 $\mathsf{Sch}/S$，可知 $X/S$ 由其 $T$-点函子决定。实际上，在我们的具体情形下还有更强的结论。

**命题 8.6**：令 $\mathsf{Sch}_{\mathrm{aff}}/S$ 为 $\mathsf{Sch}/S$ 中由 $S$ 上的仿射概形组成的全子范畴，则函子$$\mathsf{Sch}/S\longrightarrow\operatorname{Fun}\left((\mathsf{Sch}_{\mathrm{aff}}/S)^{\mathrm{op}},\operatorname{Sets}\right)$$也是全忠实的。

> *证明*：令 $\mathcal{C}=(\mathsf{Sch}/S)$ ，令 $\mathcal{D}=(\mathsf{Sch}_{\mathrm{aff}}/S)\subset \mathcal{C}$ , 已知有双射 $\operatorname{Hom}_S(X,Y)\cong\operatorname{Hom}(h_X,h_Y)$ , 按 $h_X$ 定义它把 $f:X\to Y$ 打到 $\eta:g\mapsto fg$ . 还需证明$$\operatorname{Hom}(h_X,h_Y)\cong\operatorname{Hom}(h_X|_{\mathcal{D}},h_Y|_{\mathcal{D}})$$其中 $F|_{\mathcal{D}}$ 表示将函子 $F:\mathcal{C}^{\mathrm{op}}\to\operatorname{Sets}$ 限制到 $\mathcal{D}^{\mathrm{op}}$ . 

> 考虑 $X$ 的仿射开集 $U$ 和嵌入 $\iota:U\hookrightarrow X$ , $\eta(\iota)=f|_U$ , 因此证明单射 ; 反之对 $\eta:h_X|_{\mathcal{D}}\to h_Y|_{\mathcal{D}}$ , 令 $\iota_U:U\hookrightarrow X$ 为仿射开集对应的嵌入, 那么 $\eta(\iota_U)$ 是 $U\to Y$ 的映射, 我们将证明 $\eta(\iota_U)$ 可以粘合为 $f:X\to Y$ , 并且 $\eta$ 是 $f$ 诱导的自然变换在 $\mathcal{D}$ 上的限制.

> 先证明可以粘合. $\eta$ 是自然变换要求 $\eta h_X(u^{\mathrm{op}})=h_Y(u^{\mathrm{op}})\eta$ , 也就是 $\eta(gu)=\eta(g)u$ , 其中 $g:U\to X$ , $u$ 为仿射开子集 $W\hookrightarrow U$ 嵌入, 那么 $gu=g|_W$ , 因此 $\eta(g|_W)=\eta(g)|_W$ , 特别的 $\eta(\iota_W)=\eta(\iota_U)|_W$ , 因此诸 $\eta(\iota_U)$ 粘合为 $f:X\to Y$ . 还需验证 $f$ 诱导出的自然变换是 $\eta$ , 即 $\eta(g)=fg$ , 其中 $g:T\to X$ , $T$ 是仿射概形, 那么考虑 $g^{-1}(U)$ 的仿射开子集 $W$ , 在 $\eta(gu)=\eta(g)u$ 中取 $u$ 为 $g|_W:W\to U$ , $g$ 为 $\iota_U$, 那么 $\eta(g)|_W=\eta(g|_W)=\eta(\iota_U)g|_W=f\circ (g|_W)$ . $\square$

特别地，若取 $S=\operatorname{Spec}\mathbb Z$，并使用仿射概形范畴与环范畴的等价，就发现一个概形等价于给出一个从环范畴到集合范畴的函子 $X\longmapsto\bigl(R\longmapsto X(R)\bigr)$ , 这种只使用 Yoneda 引理与定理 7.1 给出的范畴等价考虑概形, 是一种非常有用的看待概形的观点。

以相对的方式而不是绝对的方式处理概形有一些巨大优点。一个原因是，如果考虑 $X\to S\in\mathsf{Sch}/S$，并且 $S=\operatorname{Spec}A$，那么所有截面 $\Gamma(U,\mathcal O_X)$ 都带有 $A$-代数结构。这只是我们以后会遇到的许多优点中的一个。

回忆，在具有有限极限的范畴 $\mathcal C$ 中，可以对两个映射 $X\to S$ 与 $Y\to S$ 取拉回，或称纤维积，得到某个对象 $X\times_SY$，它在某种意义下具有泛性质。

**定义 8.7**：给定底概形 $S$ 上的两个概形 $X$ 与 $Y$，$X\times_SY$ 是满足如下泛性质的概形：如果另一个概形 $T$ 有映射 $T\to X$ 与 $T\to Y$，并且下图交换，
```tikz {embedFontCss=true}
\begin{tikzcd}
& T \arrow[dl] \arrow[dr] & \\
X \arrow[dr] & & Y \arrow[dl] \\
& S &
\end{tikzcd}
```
则存在唯一的映射 $T\to X\times_SY$，使上述图表分解。

回忆，我们有典范投影映射 $p_X:X\times_SY\longrightarrow X$ 和 $p_Y:X\times_SY\longrightarrow Y$ , 上述泛性质说明，$X\times_SY$ 的 $T$-值点与 $X$、$Y$ 的 $T$-值点在 $S$ 上的集合范畴中的纤维积典范地双射。用符号写为$$(X \times_S Y)(T) \xrightarrow{\cong} X(T) \times_{S(T)} Y(T)$$其中规范同构的方向如上式所示。

**定理 8.8**：概形范畴具有所有纤维积。如果 $X=\operatorname{Spec}A$、$Y=\operatorname{Spec}B$、$S=\operatorname{Spec}R$，则 $X\times_SY\cong\operatorname{Spec}(A\otimes_RB)$ .

*证明*：仿射情形是概形纤维积、环的张量积、Yoneda 引理（引理 8.5）以及定理 7.1 的泛性质的形式推论。一般概形的纤维积存在性可见 Hartshorne，[3，第 87 页，定理 II.3.2]。基本思想是考察 $X$、$Y$ 与 $S$ 的仿射开覆盖，并用 $X_i\times_{S_j}Y_k$ 覆盖 $X\times_SY$；根据我们已经证明的仿射情形，这些部分是仿射的。然后利用一般的粘合引理将这些部分粘合起来。$\square$

> 注: 设 $p_1,p_2$ 为 $X\times _SY$ 分别到 $X,Y$ 的自然投影, 并且 $X,Y$ 分别有仿射开覆盖 $\{ U_i \}, \{ V_i \}$, 则 $p_1^{-1}(U_i)$ 满足 $U_i\times _SY$ 的泛性质. 同时假设 $S_i\subset S$ 仿射, $S_i$ 在 $X,Y$ 中的原像在 $S$ 上的纤维积, 也是它们在 $S_i$ 上的纤维积. 后续从 $X,Y,S$ 仿射情形开始的粘合都是清楚的...

习题单 5 的问题 3 说明，概形的纤维积并不是带额外结构的空间的纤维积：纤维积可以诱导典范的映射$$|X\times_SY|\longrightarrow|X|\times_{|S|}|Y|$$

这个映射是满射，并且其纤维甚至可以是无限的或非连通的。

> *证明*: 取某个元素 $(x,y)\in |X|\times_{|S|}|Y|$ , $x$ 和 $y$ 的 image 是 $s$ . $x,y$ 处的局部映射给出 $\operatorname{Spec} \kappa(x)\to \operatorname{Spec} \kappa(s)$ 和 $\operatorname{Spec} \kappa(y)\to \operatorname{Spec} \kappa(s)$ . 并且和 $\operatorname{Spec} \kappa(x)\to X$ 以及 $y,s$ 的相应映射相容, 因此给出映射 $\kappa(x)\times _{\kappa(s)}\kappa(y)\to X\times _SY$ . 由于 $\kappa(x)$ 等是域, $\kappa(x)\times _{\kappa(s)}\kappa(y)$ 非空, 并且上述映射下, 其中元素在 $X,Y$ 中的 image 是 $x,y$ . $\square$

> 至于纤维无限或非连通的例子, 考虑 $\mathbb{C}\times _\mathbb{R} \mathbb{C}$ . 考虑 $\mathbb{C}\otimes _\mathbb{R}\mathbb{C}=\mathbb{C}[x]/(x^2+1)=\mathbb{C}\times \mathbb{C}$ 不连通. 无限的例子则考虑 $k(x)\times _kk(y)$ , $k(x)\otimes _kk(y)$ 等于 $k[x,y]$ 关于 $(k[x]\backslash\{ 0 \})(k[y]\backslash\{ 0 \})$ 的局部化, 取合适的 $k$ ( 比如 $\mathbb{C}$ ) 就有无限多个素理想..

这意味着从概形范畴到拓扑空间范畴、甚至到集合范畴的遗忘函子不具有左伴随 ( 右伴随保持极限从而必须保持纤维积... ) 。换句话说，不存在一种函子化的、作为遗忘函子左伴随的方式，能够从一般集合或拓扑空间产生一个概形。

[^15]: 这意味着 $\mathcal C$ 中的所有 Hom 集确实都是集合，而不是真类。
