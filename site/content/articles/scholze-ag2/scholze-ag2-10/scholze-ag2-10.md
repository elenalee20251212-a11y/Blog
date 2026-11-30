---
title: "代数几何 II 10：同调代数 II（同伦范畴）"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-10
category: mathematics/algebraic-geometry/scholze-ag2
order: 10
---

# 10. 同调代数 II（同伦范畴）

回忆上次的定理 9.10。证明中的关键步骤是观察到，把对象 $X\mapsto I^\bullet$ 送到一个内射分解，定义了函子
$$
\mathcal A\longrightarrow K^{\geq0}(\operatorname{Inj}(\mathcal A))，
$$
其中右侧范畴是 $\mathcal A$ 中非负次数内射复形的同伦范畴；我们现在将对此作更详细的讨论。

**定义 10.1**：设 $\mathcal A$ 是加性范畴。

1. 定义 $C(\mathcal A)$ 为复形范畴，即对象和映射组成的序列
   $$
   \cdots\longrightarrow X^i\xrightarrow{d^i}X^{i+1}\longrightarrow\cdots
   $$
   ，满足对所有 $i\in\mathbb Z$ 都有 $d^i\circ d^{i-1}=0$。在 $C(\mathcal A)$ 中有满子范畴 $C^{\geq0}(\mathcal A)$，其对象是非负分次复形；还有 $C^+(\mathcal A)$，其对象满足存在 $j\in\mathbb Z$，使对所有 $k<j$ 都有 $X^k=0$。
2. 设 $f,g:X^\bullet\to Y^\bullet$ 是 $C(\mathcal A)$ 中的映射（即逐次数的、与微分交换的映射）。从 $f$ 到 $g$ 的（上链）同伦是映射族 $h^i:X^i\to Y^{i-1}$，满足对所有 $i\in\mathbb Z$，
   $$
   f^i-g^i=d_Y^{i-1}\circ h^i+h^{i+1}\circ d_X^i。
   $$
   如果存在这样的 $h$，则称 $f$ 与 $g$ 同伦，记为 $f\simeq g$。
3. 定义 $K(\mathcal A)$ 为复形模同伦的范畴：它与 $C(\mathcal A)$ 有相同的对象和映射，但映射按上述同伦取商。注意，$K(\mathcal A)$ 仍是加性范畴，尽管还需要检验一些良定义性。也有有界版本，例如 $K^{\geq0}(\mathcal A)$，其对象是 $K(\mathcal A)$ 中严格满足 $X^i=0$（$i<0$）的所有对象。不过这不是通常意义下的满子范畴，因为它不对同构封闭。

在拓扑学的奇异上链复形中，如果两个空间同伦，我们可以构造上面定义的上链同伦。下面的引理说明了这个定义的合理性。

**引理 10.2**：如果 $f\simeq g$（在 $C(\mathcal A)$ 中），则对所有 $i\in\mathbb Z$，有
$$
f^*=g^*:H^i(X)\longrightarrow H^i(Y)。
$$

*证明*：将 $f^i-g^i$ 看作从 $Z^i(X)$ 到 $Z^i(Y)$ 的映射，其中 $Z^i$ 表示 $i$-闭上链。我们知道
$$
f^i-g^i=d_Y^{i-1}\circ h^i+h^{i+1}\circ d_X^i。
$$
在 $Z^i(X)$ 上，$h^{i+1}\circ d_X^i=0$；并且在两边分别对 $i$-边界 $B^i(X)$ 和 $B^i(Y)$ 取商后，$d_Y^{i-1}\circ h^i$ 也为零。因此在上同调上 $f^i=g^i$。$\square$

这立即给出如下推论。

**推论 10.3**：映射
$$
H^i:C(\mathcal A)\longrightarrow\mathcal A
$$
经过 $K(\mathcal A)$ 因子分解。

下面的定理重新表述了我们上次做的部分工作，尤其是定理 9.10 和定理 9.12；证明之后会解释这一点。

**定理 10.4**：设阿贝尔范畴 $\mathcal A$ 有足够多的内射对象。令 $\mathcal C$ 为 $K^{\geq0}(\operatorname{Inj}(\mathcal A))$ 的满子范畴，其中对象至多有一个非零上同调群，且该非零上同调群位于零次。则通过上同调函子
$$
H^0:\mathcal C\longrightarrow\mathcal A
$$
，有范畴等价。

*证明*：本质满性来自内射分解的存在性。

为了证明满忠实性，设 $I^\bullet,J^\bullet\in\mathcal C$。给定
$$
f:H^0(I^\bullet)\longrightarrow H^0(J^\bullet)，
$$
我们尝试构造 $f^\bullet:I^\bullet\to J^\bullet$。由于
$$
H^0(I^\bullet)=Z^0(I^\bullet)\subseteq I^0，\qquad H^0(J^\bullet)=Z^0(J^\bullet)\subseteq J^0，
$$
可以使用包含 $H^0(I^\bullet)\subseteq I^0$，复合
$$
H^0(I^\bullet)\longrightarrow H^0(J^\bullet)\hookrightarrow J^0，
$$
以及 $J^0$ 的内射性，得到 $f^0:I^0\to J^0$。

如果已经对所有 $i\leq n$ 构造了 $f^i:I^i\to J^i$，则考察如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}
I^{n-1} \arrow[r,"d^{n-1}"] \arrow[dd,"f^{n-1}"'] & I^n \arrow[rr,"d^n"] \arrow[dd,"f^n"'] \arrow[dr] & & I^{n+1} \arrow[dd,dashed,"f^{n+1}"] \\
& & I^n/\operatorname{im}(I^{n-1}) \arrow[ur,hookrightarrow] \arrow[dr,"d^n\circ f^n"] & \\
J^{n-1} \arrow[r,"d^{n-1}"'] & J^n \arrow[rr,"d^n"'] & & J^{n+1}
\end{tikzcd}
```
$d^n$ 和 $f^n$ 经过 $\operatorname{im}(I^{n-1})$ 的因子分解来自 $I^\bullet$ 是复形以及左侧方块交换；再利用 $J^{n+1}$ 的内射性得到 $f^{n+1}$。

为了证明忠实性，只需证明：如果 $f:I^\bullet\to J^\bullet$ 在零次上同调上诱导零映射，那么 $f$ 在 $\mathcal C$ 中就是零映射，因为我们工作在以阿贝尔群为富集的范畴中。这正是需要使用同伦范畴结构的地方。

假设 $H^0(f)=0$，则有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
H^0(I^\bullet) \arrow[r,hookrightarrow] \arrow[dd,"0"'] & I^0 \arrow[rr,"d^0"] \arrow[dd,"f^0"'] \arrow[dr] & & I^1 \arrow[ddll,dashed,bend left=45,"h^1"'] \\
& & I^0/H^0(I^\bullet) \arrow[ur,hookrightarrow] \arrow[dl] & \\
H^0(J^\bullet) \arrow[r,hookrightarrow] & J^0 & &
\end{tikzcd}
```
和前面的理由相同，可以得到 $h^1:I^1\to J^0$，使
$$
f^0=h^1\circ d^0。
$$
对 $i<0$ 置 $h^i=0$。

归纳地，假设对 $i\leq n$ 已经存在 $h^i$，考察
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=5em,row sep=4em]
& I^{n-1} \arrow[r,"d^{n-1}"] \arrow[d,"f^{n-1}"] \arrow[dl,"h^{n-1}"'] & I^n \arrow[r,"d^n"] \arrow[d,"f^n"] \arrow[dl,"h^n"'] & I^{n+1} \\
J^{n-2} \arrow[r,"d^{n-2}"'] & J^{n-1} \arrow[r,"d^{n-1}"'] & J^n &
\end{tikzcd}
```

此处微分按次数标为 $d^n$。[^校注-10-微分]
原图把 $I^n\to I^{n+1}$ 的箭头标作 $d^{n+1}$；按次数应为 $d^n$。我们注意到
$$
\begin{aligned}
f^n|_{I^{n-1}}&=d_J^{n-1}\circ f^{n-1}\\
&=d_J^{n-1}\circ(d_J^{n-2}\circ h^{n-1}+h^n\circ d_I^{n-1})\\
&=d_J^{n-1}\circ h^n\circ d_I^{n-1}。
\end{aligned}
$$
原书第二行在 $d_J^{n-2}$ 后印作 $h^{n-2}$；根据同伦公式及映射次数，这里写为 $h^{n-1}$。
因此 $(f^n-d_J^{n-1}\circ h^n)|_{I^{n-1}}=0$，从而它可以如下因子分解：
```tikz {embedFontCss=true}
\begin{tikzcd}
I^n \arrow[rr,"d^n"] \arrow[dd,"f^n-d_J^{n-1}\circ h^n"'] \arrow[dr] & & I^{n+1} \arrow[ddll,dashed,bend left=45,"h^{n+1}"'] \\
& I^n/\operatorname{im}(I^{n-1}) \arrow[ur,hookrightarrow] \arrow[dl] & \\
J^n & &
\end{tikzcd}
```
于是
$$
f^n-d_J^{n-1}\circ h^n=h^{n+1}\circ d_I^n，
$$
即 $f\simeq0$。这与定理 9.12 的证明本质相同，而定理 9.12 是定理 9.10 证明中的关键论证。$\square$

现在由左正合函子 $F$ 的导出函子定义复形：
$$
\mathcal A\xrightarrow{(H^0)^{-1}}\mathcal C\xrightarrow{F}K^{\geq0}(\mathcal B)\xrightarrow{H^i}\mathcal B，
$$
这与定义 9.11 一致，因为 $H^0$ 的逆就是取内射分解。我们还没有证明这些导出函子构成一个 $\delta$-函子，因此考虑下面的引理。

**引理 10.5**：设
$$
0\longrightarrow X\xrightarrow{f}Y\xrightarrow{g}Z\longrightarrow0
$$
是有足够多内射对象的阿贝尔范畴 $\mathcal A$ 中的短正合列。则可以为 $X,Y,Z$ 找到内射分解，使下图交换，且所有行和列都正合：
```tikz {embedFontCss=true}
\begin{tikzcd}
& 0 \arrow[d] & 0 \arrow[d] & 0 \arrow[d] & 0 \arrow[d] \\
0 \arrow[r] & X \arrow[r] \arrow[d,"f"] & I^0 \arrow[r] \arrow[d] & I^1 \arrow[r] \arrow[d] & I^2 \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & Y \arrow[r] \arrow[d,"g"] & J^0 \arrow[r] \arrow[d] & J^1 \arrow[r] \arrow[d] & J^2 \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & Z \arrow[r] \arrow[d] & K^0 \arrow[r] \arrow[d] & K^1 \arrow[r] \arrow[d] & K^2 \arrow[r] \arrow[d] & \cdots \\
& 0 & 0 & 0 & 0
\end{tikzcd}
```
其中所有 $I^i,J^i,K^i$ 都是 $\mathcal A$ 中的内射对象。

*证明梗概*：这里只给出证明梗概；完整证明见文献 [9]，它是引理 2.2.8 的对偶。先取 $X$ 的一个内射分解，再取 $Y$ 的一个内射分解，并利用定理 9.12 及一些额外工作，把映射 $f$ 延拓为内射复形的单射 $I^\bullet\hookrightarrow J^\bullet$。然后令 $K^\bullet=J^\bullet/I^\bullet$，这自然给出正合列
$$
0\longrightarrow I^\bullet\longrightarrow J^\bullet\longrightarrow K^\bullet\longrightarrow0。
$$
但 $I^\bullet$ 由内射对象组成，所以该列分裂；于是每个 $K^i$ 可以看成 $J^i$ 的直和因子，因而也是内射的。

对一个左正合函子 $F$ 应用后，定理给出一个类似于图 (10.6) 的交换图。行不一定正合，但列仍正合，因为除了第一列以外的所有列在应用 $F$ 之前都是分裂正合的，而 $F$ 是加性的。因此得到复形的短正合列；对复形的短正合列取上同调，就得到上同调的长正合列。

考虑导出函子和同调代数最初想要的应用。设 $(X,\mathcal O_X)$ 是带环空间。我们将在习题 7.2 中看到，$\mathcal O_X$-模范畴有足够多的内射对象，因此可以考虑如下函子图：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
\mathcal O_X\text{-mod} \arrow[r,"\Gamma_{\mathcal O_X}^{\mathcal O_X(X)}"] \arrow[d,"\operatorname{forg}"'] \arrow[dr,"\Gamma_{\mathcal O_X}^{\mathrm{Ab}}"] & \mathcal O_X(X)\text{-mod} \arrow[d,"\operatorname{forg}"] \\
\mathrm{Ab}(X) \arrow[r,"\Gamma_{\mathrm{Ab}(X)}^{\mathrm{Ab}}"'] & \mathrm{Ab}
\end{tikzcd}
```
我们可以使用三个不同的整体截面函子，以三种方式对 $\mathcal O_X$-模 $M$ 的整体截面函子取导出。下面的命题说明它们全部相同。本讲剩余部分将暂时使用这种笨拙的记号来表示先验上不同类型的层上同调。

**命题 10.7**：对带环空间 $(X,\mathcal O_X)$ 上的任意 $\mathcal O_X$-模 ${\mathcal M}$，有
$$
(H^i)_{\mathcal O_X}^{\mathcal O_X(X)}(X,{\mathcal M})=(H^i)_{\mathcal O_X}^{\mathrm{Ab}}(X,{\mathcal M})=(H^i)_{\mathrm{Ab}(X)}^{\mathrm{Ab}}(X,{\mathcal M})。
$$

*证明*：先证明第一个等式。考虑如下显然交换的范畴与函子图：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
& \mathcal O_X\text{-mod} \arrow[d] \arrow[dddl,bend right=55,"(H^i)_{\mathcal O_X}^{\mathcal O_X(X)}"'] \arrow[dddr,bend left=55,"(H^i)_{\mathcal O_X}^{\mathrm{Ab}}"] & \\
& K^{\geq0}(\operatorname{Inj}(\mathcal O_X\text{-mod})) \arrow[dl,"\Gamma_{\mathcal O_X}^{\mathcal O_X(X)}"'] \arrow[dr,"\Gamma_{\mathcal O_X}^{\mathrm{Ab}}"] & \\
L \arrow[rr] \arrow[d,"H^i"'] & & K^{\geq0}(\mathrm{Ab}) \arrow[d,"H^i"] \\
\mathcal O_X(X)\text{-mod} \arrow[rr] & & \mathrm{Ab}
\end{tikzcd}
```
其中为排版方便，记 $L=K^{\geq0}(\mathcal O_X(X)\text{-mod})$。对于另一个等式，只需证明 $(H^i)_{\mathrm{Ab}(X)}$ 仍然是 $\mathcal O_X$-模的一个可消去 $\delta$-函子。根据可消去性的定义，只需证明以下引理。

**引理 10.8**：如果 ${\mathcal M}$ 是内射 $\mathcal O_X$-模，则对所有 $i>0$，
$$
H^i_{\mathrm{Ab}(X)}(X,{\mathcal M})=0。
$$

*证明*：这是经典证明。首先观察，如果 ${\mathcal M}$ 内射，则 ${\mathcal M}$ 是松层；如果 ${\mathcal M}$ 是松层，则 ${\mathcal M}$ 是无环的，即对 $i>0$ 有 $H^i(X,{\mathcal M})=0$。这将是本讲剩余部分的内容。

注意，没有可以采用的捷径：内射 $\mathcal O_X$-模不自动是 $X$ 上阿贝尔群层中的内射对象。因此这个绕行是必要的。

**定义 10.9**：空间 $X$ 上的层 ${\mathcal F}$ 称为松层（flasque；德语中称为 *welk*），如果对所有开集 $U\subseteq V\subseteq X$，限制映射
$$
{\mathcal F}(V)\longrightarrow {\mathcal F}(U)
$$
都是满射。

**引理 10.10**：如果 ${\mathcal M}$ 是内射 $\mathcal O_X$-模，则 ${\mathcal M}$ 是松层。

*证明*：我们将在习题 7.3 中证明：如果 $j:U\hookrightarrow X$ 是开子集的包含，则从 $\mathcal O_X$-模到 $\mathcal O_U$-模的函子 $j^*$ 有一个左伴随 $j_!$。它把 ${\mathcal M}$ 送到预层的层化 $j_!{\mathcal M}$，其中对 $V\subseteq X$ 的赋值为：若 $V\not\subseteq U$ 则为 $0$，若 $V\subseteq U$ 则为 ${\mathcal M}(V)$。注意
$$
(j_!{\mathcal M})_x=\begin{cases}M_x,&x\in U,\\0,&\text{otherwise},\end{cases}
$$
所以该层称为延拓为零。

伴随性特别给出
$$
{\mathcal M}(U)\simeq\operatorname{Hom}_{\mathcal O_U}(\mathcal O_U,j^*{\mathcal M})\simeq\operatorname{Hom}_{\mathcal O_X}(j_!\mathcal O_U,{\mathcal M})，
$$
同样地，${\mathcal M}(V)\simeq\operatorname{Hom}_{\mathcal O_X}(j_!\mathcal O_V,{\mathcal M})$；而通过直接检查，$j_!\mathcal O_U\hookrightarrow j_!\mathcal O_V$ 是单射。因此如果 ${\mathcal M}$ 内射，就得到满射
$$
{\mathcal M}(V)=\operatorname{Hom}_{\mathcal O_X}(j_!\mathcal O_V,{\mathcal M})\twoheadrightarrow\operatorname{Hom}_{\mathcal O_X}(j_!\mathcal O_U,{\mathcal M})\simeq {\mathcal M}(U)。
$$
这正是所需的松弛性。$\square$

**引理 10.11**：如果 ${\mathcal F}$ 是阿贝尔群松层，则对所有 $i>0$ 有
$$
H^i(X,{\mathcal F})=0。
$$

*证明*：设
$$
0\longrightarrow {\mathcal F}\longrightarrow\overline {\mathcal F}\longrightarrow {\mathcal G}\longrightarrow0
$$
是层的短正合列，其中 ${\mathcal F}$ 是松层。先声称 $\overline {\mathcal F}(X)\twoheadrightarrow {\mathcal G}(X)$。取 $t\in {\mathcal G}(X)$，并利用 Zorn 引理取一个极大对 $(U,s)$，其中 $U\subseteq X$ 是开集，$s\in\overline {\mathcal F}(U)$，且 $s$ 映到 $t|_U$；这里使用了 $\overline {\mathcal F}\to {\mathcal G}$ 在茎上的满射。

假设 $U\neq X$，取 $x\in X\setminus U$，并取某个含 $x$ 的开集 $V$ 以及 $s_0\in\overline {\mathcal F}(V)$，使 $s_0\mapsto t|_V$；这同样由茎上的满射得到。于是
$$
s|_{U\cap V}-s_0|_{U\cap V}\in\ker(\overline {\mathcal F}\to {\mathcal G})(U\cap V)={\mathcal F}(U\cap V)。
$$
由于 ${\mathcal F}$ 是松层，取 $s_1\in {\mathcal F}(V)$，使其限制到 $U\cap V$ 为上面的元素。于是 $s_0+s_1$ 映到 $t|_V$，并且
$$
(s_0+s_1)|_{U\cap V}=s|_{U\cap V}。
$$
这意味着 $s$ 与 $s_0+s_1$ 可以粘合为 $\overline {\mathcal F}(U\cup V)$ 的一个截面，并且限制到 $U\cup V$ 后为 $t|_{U\cup V}$，与 $(U,s)$ 的极大性矛盾。因此 $U=X$，断言得证。

取一个单射 ${\mathcal F}\hookrightarrow\widetilde {\mathcal F}$，其中 $\widetilde {\mathcal F}$ 内射，令 ${\mathcal G}=\widetilde {\mathcal F}/{\mathcal F}$ 为余核。于是有
$$
\widetilde {\mathcal F}(X)\longrightarrow {\mathcal G}(X)\longrightarrow H^1(X,{\mathcal F})\longrightarrow H^1(X,\widetilde {\mathcal F})=0，
$$
从而 $H^1(X,{\mathcal F})=0$，且对所有 $i\geq1$，
$$
H^i(X,{\mathcal G})\simeq H^{i+1}(X,{\mathcal F})。
$$
如果知道 ${\mathcal G}$ 也是松层，就可以归纳完成证明；下面说明这一点。${\mathcal F}$ 是松层，而 $\widetilde {\mathcal F}$ 也由类似引理 10.10 的论证是松层。于是 ${\mathcal F}|_U$ 和 $\widetilde {\mathcal F}|_U$ 在空间 $U$ 上都是松层，并且由前面的断言，$\widetilde {\mathcal F}(U)\to {\mathcal G}(U)$ 是满射。

对于 $U\subseteq V\subseteq X$，有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
\widetilde {\mathcal F}(V) \arrow[r] \arrow[d] & {\mathcal G}(V) \arrow[d] \\
\widetilde {\mathcal F}(U) \arrow[r] & {\mathcal G}(U)
\end{tikzcd}
```
这说明 ${\mathcal G}(V)\to {\mathcal G}(U)$ 是满射。因此 ${\mathcal G}$ 也是松层，归纳完成。$\square$

也可以考察如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{QCoh}(X) \arrow[d] \arrow[dr,"\Gamma_{\operatorname{QCoh}}"] & \\
\mathcal O_X\text{-mod} \arrow[r,"\Gamma_{\mathcal O_X}"'] & \mathrm{Ab}
\end{tikzcd}
```
但一般而言，这两个整体截面函子并不具有相同的导出函子。这是因为拟凝聚层中的内射对象通常既不是松层，也不是无环的。

这里的要旨是：应用这些同调代数形式主义时，不要使用拟凝聚层。上述论证失败的原因是 $j_!$ 不保持拟凝聚性，所以不能像引理 10.10 的证明中那样使用它。此外，即使在概形上存在足够多的内射拟凝聚 $\mathcal O_X$-模，也是一个非平凡的定理（归功于 Gabber）。

[^校注-10-微分]: 校注：原图在 $I^n\to I^{n+1}$ 上误标为 $d^{n+1}$，已按复形指标订正。
