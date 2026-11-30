---
title: "代数几何 II 9：同调代数 I（导出函子）"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-09
category: mathematics/algebraic-geometry/scholze-ag2
order: 9
---

# 9. 同调代数 I（导出函子）

在进入本讲的核心内容之前，我们先处理上次遗留的几个问题。

**定理 9.1**：对任意阿贝尔群 $M$，存在一个单射 $M\hookrightarrow\widetilde M$，其中 $\widetilde M$ 是内射阿贝尔群。此外，阿贝尔群 $M$ 是内射的，当且仅当 $M$ 是可除的。

*证明*：先假设 $M$ 是内射的。于是对任意非零 $n\in\mathbb Z$，由乘以 $n$ 定义的映射 $\mathbb Z\to\mathbb Z$ 是单射，从而得到满射
$$
M\simeq\operatorname{Hom}(\mathbb Z,M)\longrightarrow\operatorname{Hom}(\mathbb Z,M)\simeq M，
$$
而这正是乘以 $n$ 的映射。因此 $M$ 可除。

现在假设 $M$ 可除，并取阿贝尔群的任意单射 $N\hookrightarrow\widetilde N$。我们要证明
$$
\operatorname{Hom}(\widetilde N,M)\longrightarrow\operatorname{Hom}(N,M)
$$
是满射。给定映射 $f:N\to M$，考虑所有延拓对 $(N',f':N'\to M)$ 所成的集合，其中
$$
N\subseteq N'\subseteq\widetilde N，
$$
且 $f'$ 延拓 $f$。这些延拓对按延拓关系组成一个偏序集，其中每条链都有由并集给出的上界；利用 Zorn 引理取一个极大的延拓对 $(N',f')$。替换 $N$ 为 $N'$ 后，不妨设 $(N,f)$ 是极大的。假设 $N\neq\widetilde N$，取 $x\in\widetilde N\setminus N$，则有如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}
\mathbb Z \arrow[r] & \widetilde N \\[-2pt]
m\mathbb Z \arrow[u,hook] \arrow[r] & N \arrow[u,hook] \arrow[r,"f"'] & M
\end{tikzcd}
```
其中 $\mathbb Z\to\widetilde N$ 把 $1$ 送到 $x$，而 $m\mathbb Z\subseteq\mathbb Z$ 是 $N\subseteq\widetilde N$ 在这个映射下的逆像（取 $m\geq0$）[^校注-9-内射]。映射 $m\mathbb Z\to M$ 可以延拓到 $\mathbb Z\to M$：如果 $m=0$，显然可以做到；如果 $m\neq0$，只需在 $M$ 中把一个元素除以 $m$，这由 $M$ 可除得到。因此得到延拓
$$
(N\oplus\mathbb Z)/m\mathbb Z=N+\mathbb Z\{x\}\subseteq\widetilde N，
$$
这与 $N$ 的极大性矛盾。因此 $N=\widetilde N$。

现在证明第一个断言。取 $0\neq x\in M$，则 $x\cdot\mathbb Z\subseteq M$ 要么是 $\mathbb Z$，要么是某个 $n>0$ 的 $\mathbb Z/n\mathbb Z$；这两个群都可以嵌入可除（因而内射）的群 $\mathbb Q$ 和 $\mathbb Q/n\mathbb Z$ 中。对这样的 $x$，令 $\widetilde M_x$ 为相应的这两个群之一。单射
$$
x\cdot\mathbb Z\hookrightarrow\widetilde M_x
$$
可以延拓为 $M\to\widetilde M_x$，因为 $\widetilde M_x$ 是内射的。于是考虑映射
$$
M\longrightarrow\prod_{0\neq x\in M}\widetilde M_x。
$$
这个映射是单射，因为对每个非零 $x\in M$，相应的坐标映射 $f_x:M\to\widetilde M_x$ 在 $x\mathbb Z$ 上是所选的单射，因而 $f_x(x)\neq0$；而 $\widetilde M:=\prod_{0\neq x\in M}\widetilde M_x$ 也是内射的，因为内射对象的积仍是内射的（类似引理 8.10 的第 2 部分）。

注意，这个证明使用了 Zorn 引理，因而等价于使用选择公理；它是非常非构造性的。$\square$

回忆上次的情形：有一个空间 $X$，并考虑从 $X$ 上阿贝尔群层范畴到阿贝尔群范畴的整体截面函子，我们希望由此构造上同调。今天我们沿着 Grothendieck 和 Cartan–Eilenberg 的思路，进入纯粹抽象的同调代数，通过上同调 $\delta$-函子的构造和基本理论找到答案。

**定义 9.2**：设 $\mathcal A$ 是一个范畴。

1. 如果 $\mathcal A$ 有一个（在唯一同构意义下）既是始对象又是终对象的对象，则称 $\mathcal A$ 是带零对象的；该对象称为 $\mathcal A$ 中的零对象，记为 $0$。
2. 如果 $\mathcal A$ 是带零对象的，并且对任意 $X,Y\in\mathcal A$，余积 $X\amalg Y$ 与积 $X\times Y$ 存在，且典范映射
   $$
   \begin{pmatrix}\operatorname{id}_X&0\\0&\operatorname{id}_Y\end{pmatrix}:X\amalg Y\longrightarrow X\times Y
   $$
   是同构，则称 $\mathcal A$ 是预加性的。[^校注-9-预加性]我们把积或余积都记为 $X\oplus Y$。
3. 如果 $\mathcal A$ 是预加性的，并且对任意 $X,Y\in\mathcal A$，Hom 幺半群 $\operatorname{Hom}_{\mathcal A}(X,Y)$ 在其自然幺半群结构下是阿贝尔群（见下面的备注），则称 $\mathcal A$ 是加性的。
4. 最后，如果 $\mathcal A$ 是加性的，并且对 $\mathcal A$ 中任意 $f:X\to Y$，核与余核都存在，且自然映射
   $$
   \operatorname{coim}(f):=\operatorname{coker}(\ker(f)\to X)\longrightarrow\ker(Y\to\operatorname{coker}(f))=:\operatorname{im}(f)
   $$
   是同构，则称 $\mathcal A$ 是阿贝尔范畴。这里
   $$
   \ker(f):=\varprojlim\left(0\longrightarrow Y\longleftarrow X\right)，\qquad
   \operatorname{coker}(f):=\varinjlim\left(X\xrightarrow{f}Y\longleftarrow0\right)。
   $$

**备注 9.3**：以上所有定义都是范畴的性质，而不是额外的数据；有时教材会以额外数据的方式呈现这些材料。

1. 如果 $\mathcal A$ 带零对象，则对任意 $X,Y\in\mathcal A$ 都有典范零映射 $X\to0\to Y$，因而 $\operatorname{Hom}_{\mathcal A}(X,Y)$ 是带基点的集合。集合范畴和拓扑空间范畴不是带零对象的，但带基点拓扑空间、环、$R$-模、群等范畴是带零对象的。
2. 如果 $\mathcal A$ 是预加性的，那么对任意 $X,Y\in\mathcal A$，带基点的 Hom 集可以通过如下复合得到阿贝尔幺半群结构：
   $$
   f+g:X\xrightarrow{\Delta_X}X\times X\xrightarrow{\sim}X\amalg X\xrightarrow{(f,g)}Y。
   $$
   对任意 $X,Y,Z\in\mathcal A$，复合映射
   $$
   \operatorname{Hom}_{\mathcal A}(X,Y)\times\operatorname{Hom}_{\mathcal A}(Y,Z)\longrightarrow\operatorname{Hom}_{\mathcal A}(X,Z)
   $$
   是阿贝尔幺半群的映射。
3. 如果 $\mathcal A$ 是加性的，则它自然地以阿贝尔群为富集范畴。
4. 阿贝尔群范畴、$R$-模范畴、当 $R$ 为 Noether 环时的有限生成 $R$-模范畴、空间 $X$ 上阿贝尔群层的范畴、概形 $X$ 上拟凝聚层的范畴，以及 Noether 概形上相干层的范畴，都是阿贝尔范畴。

还要注意这些定义中包含的对偶性。范畴 $\mathcal A$ 是阿贝尔范畴，当且仅当 $\mathcal A^{\operatorname{op}}$ 是阿贝尔范畴。因此，从现在起我们在这一一般性下所说的一切都可以对偶化（例如左正合与右正合、内射与投射等）。

**定义 9.4**：设 $\mathcal A$ 和 $\mathcal B$ 是两个阿贝尔范畴。加性函子 $F:\mathcal A\to\mathcal B$ 称为左正合的，如果对任意 $f:X\to Y$，典范映射
$$
F(\ker(f))\longrightarrow\ker(F(f))
$$
是同构。

这里，加性函子是指显然的含义：加性范畴之间的函子 $F:\mathcal A\to\mathcal B$ 必须保持直和 $\oplus$ 和零对象。加性函子还给出群同态
$$
\operatorname{Hom}_{\mathcal A}(X,Y)\longrightarrow\operatorname{Hom}_{\mathcal B}(F(X),F(Y))。
$$

为了让上面的定义更容易记忆，也可以等价地说，加性函子 $F:\mathcal A\to\mathcal B$ 左正合，是指对 $\mathcal A$ 中的每个短正合列
$$
0\longrightarrow A\longrightarrow B\longrightarrow C\longrightarrow0
$$
，在 $\mathcal B$ 中有正合列
$$
0\longrightarrow F(A)\longrightarrow F(B)\longrightarrow F(C)。
$$

典型的例子是左正合函子 $\operatorname{Hom}_{\mathcal A}(M,-)$ 与 $\Gamma(X,-)$，以及右正合函子 $-\otimes_AM$。在课程的后面还会出现许多其他例子。

我们已经明确给出了上面的定义，但把下面的定义留给读者自己完成：在阿贝尔范畴 $\mathcal A$ 中，可以定义上链复形、上链复形的上同调以及正合列。

**定义 9.5**：设 $F:\mathcal A\to\mathcal B$ 是阿贝尔范畴之间的左正合函子。延拓 $F$ 的上同调 $\delta$-函子，是一列加性函子
$$
F^i:\mathcal A\longrightarrow\mathcal B,\qquad F^0=F，
$$
连同边界映射（对下面的短正合列自然）
$$
\delta:F^i(Z)\longrightarrow F^{i+1}(X)
$$
，其中对 $\mathcal A$ 中的每个短正合列 $0\to X\to Y\to Z\to0$，得到如下正合复形：
$$
0\longrightarrow F^0(X)\longrightarrow F^0(Y)\longrightarrow F^0(Z)\xrightarrow{\delta}F^1(X)\longrightarrow F^1(Y)\longrightarrow F^1(Z)\xrightarrow{\delta}F^2(X)\longrightarrow\cdots。
$$
此外，如果这样的 $\delta$-函子在延拓 $F$ 的上同调 $\delta$-函子范畴中是始对象，则称它是泛的。

延拓左正合函子的 $\delta$-函子以某种方式测量 $F$ 不是正合函子的程度。实践中很难检验一个给定的 $\delta$-函子是否泛；这在某种意义上只是一个有益于理论的漂亮范畴定义。下面是 Grothendieck 在文献 [4] 中的定义，事实证明它是检验给定 $\delta$-函子是否泛的实用方法。

**定义 9.6**：加性函子 $G:\mathcal A\to\mathcal B$ 称为可消去的，如果对每个 $X\in\mathcal A$，存在一个单射
$$
X\hookrightarrow\widetilde X
$$
使得 $G(\widetilde X)=0$。上同调 $\delta$-函子称为可消去的，如果对所有 $i\geq1$（不包括 $F^0=F$），$F^i$ 都是可消去的。

这里的单射就是单态射：范畴 $\mathcal C$ 中的单态射 $u$ 是一个满足条件 $u\circ f=u\circ g$ 蕴含 $f=g$ 的映射，其中 $f,g$ 是使这些复合有意义的任意映射。对偶概念是满态射。

**定义 9.7**：设 $\mathcal A$ 是阿贝尔范畴。

1. 若 $X\in\mathcal A$ 使得 $\operatorname{Hom}_{\mathcal A}(-,X)$ 正合，则称 $X$ 是内射对象。这等价于对所有单射 $X\hookrightarrow\widetilde X$，该单射分裂（这是定义 8.5 的直接推广）。对偶地，可以定义投射对象。
2. 若对每个 $X\in\mathcal A$ 都存在一个单射 $X\hookrightarrow\widetilde X$，其中 $\widetilde X$ 是内射对象，则称 $\mathcal A$ 有足够多的内射对象。

**备注 9.8**：如果 $G:\mathcal A\to\mathcal B$ 可消去，且 $X\in\mathcal A$ 是内射对象，那么 $G(X)=0$。事实上，取可消去性给出的单射 $X\hookrightarrow\widetilde X$，使 $G(\widetilde X)=0$。由于 $X$ 内射，得到截面 $\widetilde X\to X$，从而 $X$ 是 $\widetilde X$ 的直和因子。由于 $G$ 是加性的，$G(X)$ 是 $G(\widetilde X)$ 的直和因子，故 $G(X)=0$。

注意，如果 $\mathcal A$ 有足够多的内射对象，则 $G$ 可消去，当且仅当对所有内射对象 $X\in\mathcal A$ 都有 $G(X)=0$。这由备注 9.8 得到。定理 8.8 说明，空间 $X$ 上阿贝尔群层的范畴有足够多的内射对象；我们将在习题 7.2 中证明，环的 $A$-模范畴以及带环空间 $(X,\mathcal O_X)$ 的 $\mathcal O_X$-模范畴都有足够多的内射对象。

下面的定理说明为什么要定义可消去的 $\delta$-函子。

**定理 9.9**：如果 $(F^i)_{i\geq0}$ 是可消去的上同调 $\delta$-函子，则它是泛的。

*证明*：令 $(G^i)$ 是延拓 $F$ 的任意上同调 $\delta$-函子。我们希望对所有 $i\geq0$ 构造自然变换 $F^i\to G^i$，并通过归纳完成。由于 $F^0=G^0=F$，$i=0$ 是初始情形。

假设已经构造了 $i=0,\ldots,n-1$ 的自然变换。对任意 $X\in\mathcal A$，取一个单射 $X\hookrightarrow\widetilde X$，使 $F^i(\widetilde X)=0$；这是因为 $F^i$ 可消去。于是得到带正合行的图：
```tikz {embedFontCss=true}
\begin{tikzcd}
F^{i-1}(\widetilde X) \arrow[r] \arrow[d] & F^{i-1}(\widetilde X/X) \arrow[r,"\delta_F"] \arrow[d] & F^i(X) \arrow[r] \arrow[d,dashed,"\varphi"] & F^i(\widetilde X)=0 \\
G^{i-1}(\widetilde X) \arrow[r] & G^{i-1}(\widetilde X/X) \arrow[r,"\delta_G"] & G^i(X) \arrow[r] & G^i(\widetilde X)
\end{tikzcd}
```
由余核的函子性，得到
$$
F^i(X)=\operatorname{coker}(a)\longrightarrow\operatorname{coker}(b)。
$$
这里等式来自顶行的正合性以及 $F^i(\widetilde X)=0$；再由 $\delta_G$ 的正合性，这个映射实际上落在 $G^i(X)$ 中，于是得到唯一映射
$$
\varphi:F^i(X)\longrightarrow G^i(X)。
$$
要检查它与 $\widetilde X$ 的选择无关，只需注意两个不同的 $\widetilde X,\widetilde X'$ 都可以单射到将 $X$ 的对角像取商所得的直和中，因此只需检查扩张 $\widetilde X$ 的情形，而这是显然的。还需要检查关于 $X$ 的自然性以及这些映射与 $\delta$ 等相容；这并不困难，只是有些繁琐。$\square$

这个定理直接导出下面的结果。

**定理 9.10**：设 $F:\mathcal A\to\mathcal B$ 是阿贝尔范畴之间的左正合函子，并假设 $\mathcal A$ 有足够多的内射对象。则存在延拓 $F$ 的可消去（因而泛的）上同调 $\delta$-函子。

**定义 9.11**：函子 $F:\mathcal A\to\mathcal B$ 的第 $i$ 个右导出函子记为
$$
R^iF:\mathcal A\longrightarrow\mathcal B，
$$
定义为上一定理中的第 $i$ 个可消去函子。当 $F=\Gamma$ 时，写作 $H^i=R^i\Gamma$。

*证明*：现在说明我们在定义 $F$ 的右导出函子时本质上没有选择。令 $X\in\mathcal A$，取一个内射对象 $I^0\in\mathcal A$ 和一个单射
$$
X=:X^0\hookrightarrow I^0，
$$
从而有正合列
$$
0\longrightarrow X^0\longrightarrow I^0\longrightarrow X^1\longrightarrow0，
$$
其中 $X^1$ 是余核。若这样的 $F^1$ 存在，由 $F^i(I)=0$（当 $I$ 内射时）得到正合列
$$
F(I^0)\longrightarrow F(X^1)\longrightarrow F^1(X^0)\longrightarrow0。
$$
继续这个过程，得到正合列
$$
0\longrightarrow X^i\longrightarrow I^i\longrightarrow X^{i+1}\longrightarrow0。
$$
可以用下图概括这些信息：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
0 \arrow[r] & X=X^0 \arrow[r,"d"] & I^0 \arrow[rr,"d^0"] \arrow[dr,two heads] & & I^1 \arrow[rr,"d^1"] \arrow[dr,two heads] & & I^2 \arrow[r,"d^2"] & \cdots \\
& & & X^1 \arrow[ur,hook] & & X^2 \arrow[ur,hook]
\end{tikzcd}
```
顶行是一个复形，称为 $X$ 的内射分解。内射分解是一个正合列
$$
0\longrightarrow X\longrightarrow I^0\longrightarrow I^1\longrightarrow\cdots，
$$
其中 $X\to I^0$ 是单射且所有 $I^i$ 都是内射对象。

于是得到同构链
$$
F^i(X^0)\simeq F^{i-1}(X^1)\simeq\cdots\simeq F^1(X^{i-1})=\operatorname{coker}\bigl(F(I^{i-1})\to F(X^i)\bigr)。
$$

唯一的问题在于，这依赖于所选择的内射分解。不过，先注意可以把这个余核改写为
$$
H^i(F(I^\bullet))。
$$
事实上，由构造 $X^{i+1}\hookrightarrow I^{i+1}$ 是单射，因而
$$
0\longrightarrow X^i\longrightarrow I^i\xrightarrow{d^i}I^{i+1}
$$
正合；由 $F$ 的左正合性，
$$
F(X^i)=\ker(F(d^i))，
$$
于是显然有
$$
H^i(F(I^\bullet))=F(X^i)/\operatorname{im}(F(d^{i-1}))=\operatorname{coker}\bigl(F(I^{i-1})\to F(X^i)\bigr)。
$$

因此，构造 $F^i$ 的方案被迫是：对每个 $X\in\mathcal A$，选择一个内射分解
$$
0\longrightarrow X\longrightarrow I^0\longrightarrow I^1\longrightarrow I^2\longrightarrow\cdots，
$$
然后把 $F$ 应用于 $I^\bullet$，并定义
$$
F^i(X):=H^i(F(I^\bullet))。
$$
还需要证明这与 $I^\bullet$ 的选择无关，这由下面的定理给出。

**定理 9.12**：设 $\mathcal A$ 是阿贝尔范畴，考虑 $\mathcal A$ 中的如下实线图：
```tikz {embedFontCss=true}
\begin{tikzcd}
0 \arrow[r] & X \arrow[r,"d"] \arrow[d,"f"] & I^0 \arrow[r,"d^0"] \arrow[d,dashed,"f^0"] & I^1 \arrow[r,"d^1"] \arrow[d,dashed,"f^1"] & \cdots \\
0 \arrow[r] & Y \arrow[r,"e"] & J^0 \arrow[r,"e^0"] & J^1 \arrow[r,"e^1"] & \cdots
\end{tikzcd}
```
其中 $I^\bullet$ 和 $J^\bullet$ 分别是 $X$ 和 $Y$ 的内射分解。则存在虚线箭头 $f^i$，使整个图交换；并且任意两个选择 $f^i$ 与 $f'^i$ 之间都有链同伦。

*证明*：为了定义 $f^0$，取单射 $X\hookrightarrow I^0$ 与复合映射 $X\to Y\to J^0$。由于 $J^0$ 内射，得到映射 $f^0:I^0\to J^0$，使相应图交换。

对于 $f^1$，注意 $e^0\circ f^0$ 通过 $X^1=\operatorname{coker}(d)$ 因子分解，因为
$$
e^0\circ f^0\circ d=e^0\circ e\circ f=0。
$$
然后考虑 $X^1\hookrightarrow I^1$，把这个因子化映射送到 $J^1$，并利用 $J^1$ 的内射性得到 $f^1:I^1\to J^1$。重复该构造，归纳得到复形的映射 $f^\bullet:I^\bullet\to J^\bullet$。

关于链同伦，我们希望对所有 $i\geq1$ 有映射
$$
h^i:I^i\longrightarrow J^{i-1}
$$
，使
$$
f^0-f'^0=h^1\circ d^0，
$$
并且对 $i\geq1$，
$$
f^i-f'^i=h^{i+1}\circ d^i+e^{i-1}\circ h^i。
$$
下节课我们会更严格地讨论链同伦。

先考虑 $h^1$。有如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=large]
0 \arrow[r] & X \arrow[r] \arrow[d,"f"] & I^0 \arrow[d,shift left=0.7ex,"f^0"] \arrow[d,shift right=0.7ex,"f'^0"'] \\
0 \arrow[r] & Y \arrow[r] & J^0
\end{tikzcd}
```
由正合性，$f^0-f'^0$ 经过 $X^1$ 因子分解；而 $I^0/X=X^1$ 嵌入 $I^1$，所以利用 $J^0$ 的内射性得到 $h^1:I^1\to J^0$。

下一步考虑
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
I^0 \arrow[r,"d^0"] \arrow[d,"f^0-f'^0"'] & I^1 \arrow[d,"f^1-f'^1"] \arrow[dl,"h^1" description] \\
J^0 \arrow[r,"e^0"'] & J^1
\end{tikzcd}
```
。将 $f^1-f'^1$ 限制到 $I^0$ 上，得到
$$
(f^1-f'^1)\circ d^0=e^0\circ(f^0-f'^0)=e^0\circ h^1\circ d^0。
$$
因此
$$
f^1-f'^1-e^0\circ h^1
$$
在 $I^0$ 上为零，于是它经过商对象 $I^1/\operatorname{im}(d^0)$ 因子分解；而 $d^1:I^1/\operatorname{im}(d^0)\hookrightarrow I^2$ 是单射，故映射
$$
f^1-f'^1-e^0\circ h^1:I^1/\operatorname{im}(d^0)\longrightarrow J^1
$$
利用 $J^1$ 的内射性延拓为 $h^2:I^2\to J^1$。

继续归纳构造，并注意到由于 $J^\bullet$ 是复形，
$$
e^i\circ(f^i-f'^i)=e^i\circ(h^{i+1}\circ d^i+e^{i-1}\circ h^i)=e^i\circ h^{i+1}\circ d^i。
$$
这就完成了链同伦的构造。注意，我们并不严格需要 $I^\bullet$ 由内射对象组成；这一点将在以后给出有用的观察。$\square$

[^校注-9-内射]: 校注：原文将整数 $m$ 说成映射的限制，且把各个坐标映射 $M\to\widetilde M_x$ 误称为单射；此处分别改为逆像子群 $m\mathbb Z$ 和“每个非零元素至少被一个坐标检测到”的正确论证。下文统一以 $d:X\to I^0$ 表示增广映射，以 $d^i:I^i\to I^{i+1}$ 表示复形微分；同伦图以差映射表示。

[^校注-9-预加性]: 校注：此处保留原文 preadditive 的用词；这一条件通常称为半加性（semiadditive）。通常的预加性要求 Hom 集为阿贝尔群且复合双线性，不应将两种约定混淆。
