---
title: "代数几何 II 5：Kähler 微分"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-05
category: mathematics/algebraic-geometry/scholze-ag2
order: 5
---

# 5. Kähler 微分

回忆上一讲关于 Kähler 微分模的定义（命题 4.15 及其后内容）。注意，把一个映射 $R\to A$ 送到 $\Omega^1_{A/R}$ 是一个函子性构造。换句话说，给定如下交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r,"f"] & A' \\
R \arrow[r] \arrow[u] & R' \arrow[u]
\end{tikzcd}
```
于是得到一个典范态射
$$
A'\otimes_A\Omega^1_{A/R}\longrightarrow\Omega^1_{A'/R'}，
$$
它把 $a'\otimes da$ 送到 $a'df(a)$。如果上面的方块是推出方块，则可以证明这个映射是同构的（命题 4.18 的第 1 部分）。下面的引理比较某一类提升与导数。

**引理 5.1（导数与提升）**：给定如下环同态的交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
R \arrow[r] \arrow[d] & A \arrow[d,"f"] \\
B \arrow[r,"\pi"'] \arrow[ur,dashed] & B/I
\end{tikzcd}
```
其中 $I^2=0$（因此 $I$ 自然是一个 $B/I$-模）。

1. 若 $\varphi_1,\varphi_2:A\to B$ 是 $f$ 的两个提升（即 $\pi\circ\varphi_i=f$），则
   $$
   \delta:=\varphi_1-\varphi_2:A\longrightarrow I
   $$
   是一个 $R$-线性导数。
2. 若 $\varphi:A\to B$ 是 $f$ 的一个提升，且 $\delta:A\to I$ 是一个 $R$-线性导数，则
   $$
   \varphi+\delta:A\longrightarrow B
   $$
   是 $f$ 的另一个提升。

注意，结合第 1、2 部分可知，在存在提升的前提下，$A$ 到 $I$ 的 $R$-线性导数集合在 $f$ 的提升集合上自由且传递地作用。

*证明*：两个部分都需要一些等式和计算。对于第 1 部分，设 $a,b\in A$，则
$$
\begin{aligned}
\delta(ab)&=\varphi_1(ab)-\varphi_2(ab)\\
&=\varphi_1(a)\varphi_1(b)-\varphi_1(a)\varphi_2(b)+\varphi_1(a)\varphi_2(b)-\varphi_2(a)\varphi_2(b)\\
&=\varphi_1(a)\delta(b)+\varphi_2(b)\delta(a)。
\end{aligned}
$$
$I$ 上的 $A$-模作用可以通过 $\varphi_1$ 或 $\varphi_2$ 给出，二者给出相同的作用，因此上式变为
$$
\delta(ab)=a\delta(b)+b\delta(a)。
$$
又由于 $\delta$ 显然是 $R$-线性的，它就是一个导数。

对于第 2 部分，我们要考察 $\varphi+\delta$ 是否确实是代数映射；因为一旦如此，它显然就是一个提升。对 $a,b\in A$，有
$$
\begin{aligned}
(\varphi+\delta)(ab)&=\varphi(ab)+\delta(ab)\\
&=\varphi(a)\varphi(b)+a\delta(b)+b\delta(a)\\
&=\varphi(a)\varphi(b)+\varphi(a)\delta(b)+\varphi(b)\delta(a)+\delta(a)\delta(b)。
\end{aligned}
$$
最后一个等式来自 $I^2=0$，即 $\delta(a)\delta(b)=0$。于是立即得到
$$
(\varphi+\delta)(ab)=(\varphi+\delta)(a)(\varphi+\delta)(b)，
$$
证明完成。$\square$

从这个引理可以迅速得到一些推论。

**推论 5.2**：从 $A$ 到一个 $A$-模 $M$ 的 $R$-线性导数，与满足下述条件的映射 $\varphi$ 之间存在同构：$\varphi$ 是投影映射 $A[M]\to A$ 的一个 $R$-线性截面 $A\to A[M]$。这里采用记号
$$
A[M]=A\oplus\varepsilon M,\qquad (a,m)(a',m')=(aa',am'+a'm)。
$$
因此有 $M\to A[M]\to A$，其中后一个映射是到 $A$ 上的投影；由于 $M^2=0$，这是一个平方零扩张。

**推论 5.3**：仿射概形的映射
$$
\operatorname{Spec}A\longrightarrow\operatorname{Spec}R
$$
形式非分歧，当且仅当
$$
\Omega^1_{A/R}=0。
$$

后一推论的证明正是把引理 5.1 中的图通过函子 $\operatorname{Spec}$ 变换，再应用定义 4.3。现在我们希望把 Kähler 微分模局部化，这将使我们最终能够讨论 Kähler 微分的拟凝聚层。

**引理 5.4**：设 $S\subseteq A$ 是一个乘法子集，则
$$
\Omega^1_{A/R}\otimes_AA[S^{-1}]\simeq\Omega^1_{A[S^{-1}]/R}。
$$

*证明*：我们可以尝试通过定义双射
$$
da\otimes\frac{a'}s\longmapsto\frac{a'}s\,d a
$$
来证明这一点，其逆映射由商法则确定：
$$
d\left(\frac as\right)\longmapsto da\otimes\frac1s-ds\otimes\frac a{s^2}。
$$
然后还需要检验它是良定义的，等等。另一种办法是采用 Kähler 微分模 $\Omega^1_{A/R}$ 的另一种定义。

**命题 5.5**：令 $X=\operatorname{Spec}A$、$S=\operatorname{Spec}R$，给定映射 $X\to S$，并令
$$
\Delta_{X/S}:X\longrightarrow X\times_SX
$$
为对角映射，即由 $A$ 作为 $R$-代数的乘法给出的闭嵌入，并令相应的理想为 $I\subseteq A\otimes_RA$。则可以把 $A/R$ 的 Kähler 微分模识别为
$$
\Omega^1_{A/R}\simeq I/I^2\simeq\Delta_{X/S}^*(\widetilde I)(X)。
$$

利用这个命题来完成引理 5.4 的证明，我们有
$$
I\otimes_{A\otimes_RA}\bigl(A[S^{-1}]\otimes_RA[S^{-1}]\bigr)
\simeq\ker\bigl(A[S^{-1}]\otimes_RA[S^{-1}]\longrightarrow A[S^{-1}]\bigr)=:J。
$$
于是得到如下同构链：
$$
\Omega^1_{A/R}\otimes_AA[S^{-1}]
\simeq I/I^2\otimes_AA[S^{-1}]
\simeq J/J^2
\simeq\Omega^1_{A[S^{-1}]/R}。
$$

现在证明这个命题。

*命题 5.5 的证明*：在命题 5.5 的假设下，考虑 $R$-线性导数
$$
\delta:A\longrightarrow I/I^2,\qquad a\longmapsto1\otimes a-a\otimes1。
$$
首先需要检查它确实是一个导数。我们有
$$
\begin{aligned}
\delta(ab)&=1\otimes ab-ab\otimes1\\
&=1\otimes ab-a\otimes b+a\otimes b-ab\otimes1\\
&=b\delta(a)+a\delta(b)。
\end{aligned}
$$
这里 $I/I^2$ 上的 $A$-模结构由
$$
ai=(a\otimes1)i=(1\otimes a)i
$$
给出。由此得到一个映射
$$
\Omega^1_{A/R}\longrightarrow I/I^2,\qquad da\longmapsto1\otimes a-a\otimes1。
$$

为了得到相反方向的映射，考虑泛导数 $d:A\to\Omega^1_{A/R}$，并据此定义映射
$$
\varphi_1,\varphi_2:A\longrightarrow A[\Omega^1_{A/R}],\qquad
\varphi_1(a)=(a,0),\quad\varphi_2(a)=(a,da)。
$$
由张量积的泛性质，得到映射
$$
A\otimes_RA\longrightarrow A[\Omega^1_{A/R}],\qquad a\otimes b\longmapsto a(b+db)。
$$
进而得到
$$
I/I^2\longrightarrow\Omega^1_{A/R},\qquad
\sum_i a_i\otimes b_i\longmapsto\sum_i a_i(b_i+db_i)=\sum_i a_i db_i。
$$
直接检验即可知这两个映射互为逆映射。$\square$

**备注 5.6**：这件事有几何上的动机：基本上，$(I/I^2)^\vee$ 是对角的法丛，而 $(\Omega^1_{A/R})^\vee$ 是 $X$ 的切丛。因此它们之间的同构只不过是把对角从 $X\times_SX$ 投影到一个坐标 $X\times_SX\to X$。

现在我们将使用引理 5.4 的局部化，把 Kähler 微分整体化。

**推论 5.7**：在 $S=\operatorname{Spec}R$ 上的 $X=\operatorname{Spec}A$ 中，对主开集赋值
$$
D(f)\longmapsto\Omega^1_{A[f^{-1}]/R}\simeq\Omega^1_{A/R}\otimes_AA[f^{-1]}
$$
确定了 $X$ 上的一个拟凝聚层 $\Omega^1_{X/S}$。此外，
$$
\Omega^1_{X/S}\simeq\Delta_X^*(\widetilde I)，
$$
其中 $I$ 是与闭嵌入 $\Delta:X\to X\times_SX$ 对应的理想。

这也促使我们给出如下的一般定义。

**定义 5.8**：设 $f:X\to S$ 是概形的任意态射。此时
$$
\Delta_{X/S}:X\longrightarrow X\times_SX
$$
是一个局部闭浸入，因此可以分解为闭浸入
$$
\Delta^U_{X/S}:X\longrightarrow U
$$
和开浸入 $U\subseteq X\times_SX$。我们定义
$$
\Omega^1_{X/S}:=(\Delta^U_{X/S})^*(I)，
$$
其中照例 $I$ 是定义 $X$ 在 $U$ 中的理想子层。如果 $X$ 是分离的，则可以取 $U=X\times_SX$。注意，这个陈述与 $U$ 的选择无关；并且若把 $\Omega^1_{X/S}$ 限制到某个仿射开集 $U=\operatorname{Spec}A$，就得到
$$
\left.\Omega^1_{X/S}\right|_U\simeq\widetilde{\Omega^1_{A/R}}。
$$

下面的命题推广了习题 4.1（也可与命题 4.18 对照）。

**命题 5.9**：设 $f:X\to Y$、$g:Y\to S$ 是概形的态射。

1. 存在一个典范导数
   $$
   d:\mathcal O_X\longrightarrow\Omega^1_{X/S}
   $$
   ，它在仿射情形限制为泛导数。
2. 层 $\Omega^1_{X/S}$ 关于 $S$ 的底变换相容。
3. 序列
   $$
   f^*\Omega^1_{Y/S}\longrightarrow\Omega^1_{X/S}\longrightarrow\Omega^1_{X/Y}\longrightarrow0
   $$
   正合，其中第一个映射把 $da$ 送到 $df^\#(a)$，这里 $a\in \mathcal O_Y$。
4. 如果 $f$ 是理想层 $I\subseteq \mathcal O_Y$ 所定义的闭浸入，则序列
   $$
   I/I^2:=f^*I\xrightarrow{d}f^*\Omega^1_{Y/S}\longrightarrow\Omega^1_{X/S}\longrightarrow0
   $$
   正合。

我们得到推论 5.3 的一个有用推广。

**推论 5.10**：给定概形的任意态射 $f:X\to S$，以下条件等价：

1. 态射 $f$ 形式非分歧。
2. 层 $\Omega^1_{X/S}=0$。

此外，如果 $f$ 局部有限型，则还等价于以下条件：

3. 对角映射 $\Delta_{X/S}:X\to X\times_SX$ 是开浸入（回忆局部闭浸入是非分歧的）。

*证明*：一切都可以局部地证明，因此取 $X=\operatorname{Spec}A$、$S=\operatorname{Spec}R$，并令 $I$ 为乘法映射
$$
A\otimes_RA\longrightarrow A
$$
的核。我们已经看到了条件 1 与 2 的等价性；条件 3 蕴含条件 2，是因为此时 $I=0$，从而
$$
i_*\mathcal O_{X\times_XX}\longrightarrow \mathcal O_X
$$
是同构。现在假设条件 2。于是 $f$ 局部有限型，并且 $\Delta_{X/S}$ 局部有限呈示。事实上，如果 $a_i$ 是 $R$-代数生成元，则元素
$$
1\otimes a_i-a_i\otimes1
$$
生成 $I$。假设 $I/I^2=0$，则 Nakayama 引理蕴含对 $\Delta_{X/S}(\operatorname{Spec}A)$ 中的每个 $x$ 都有 $I_x=0$，从而 $\Delta_{X/S}$ 是平坦的；而习题 2.3 表明，此时 $\Delta_{X/S}$ 是开浸入。这里所用的习题 2.3 是：给定闭浸入 $f:X\to S$，证明 $f$ 平坦且局部有限呈示，当且仅当 $f$ 是开浸入。$\square$

**命题 5.11**：给定概形的态射 $f:X\to Y$ 和 $g:Y\to S$，则序列
$$
f^*\Omega^1_{Y/S}\longrightarrow\Omega^1_{X/S}\longrightarrow\Omega^1_{X/Y}\longrightarrow0
$$
正合。

1. 如果 $f$ 形式光滑，则上述序列左端也正合（因而第一个映射是单射），并且局部可分裂。
2. 如果 $g\circ f$ 形式光滑，且上述正合序列局部可分裂，则 $f$ 形式光滑。

*证明*：这些条件都是局部的，因此可以令 $X=\operatorname{Spec}C$、$Y=\operatorname{Spec}B$、$S=\operatorname{Spec}A$。于是需要证明，在 $f$ 形式光滑时，
$$
0\longrightarrow C\otimes_B\Omega^1_{B/A}\longrightarrow\Omega^1_{C/A}\longrightarrow\Omega^1_{C/B}\longrightarrow0
$$
正合且局部可分裂。具体而言，需要构造第一个映射的某个收缩 $\rho$，其定义为
$$
c\otimes db\longmapsto cdf^\#(b)。
$$
由于 $f$ 形式光滑，我们得到提升
$$
\eta:C\longrightarrow C[C\otimes_B\Omega^1_{B/A}]
$$
，定义为 $\eta=(\psi,\delta)$，其中特别地，$\delta$ 是一个 $A$-线性导数
$$
\delta:C\longrightarrow C\otimes_B\Omega^1_{B/A}。
$$
回忆 $\eta$ 的陪域作为模就是
$$
C\oplus(C\otimes_B\Omega^1_{B/A})。
$$
由 $\Omega^1_{C/A}$ 的泛性质，得到映射
$$
\rho:\Omega^1_{C/A}\longrightarrow C\otimes_B\Omega^1_{B/A},
$$
它把 $dc$ 送到 $\delta(c)$。检验 $\rho$ 是收缩，只需注意
$$
\rho\bigl(cdf^\#(b)\bigr)=c\delta\bigl(f^\#(b)\bigr)=cdf^\#(b)。
$$
这就证明了第 1 部分。

对于第 2 部分，设 $g\circ f$ 形式光滑，并假设所讨论的正合序列局部可分裂。为了证明 $f$ 形式光滑，我们考虑如下提升问题：
```tikz {embedFontCss=true}
\begin{tikzcd}
R/I & C \arrow[l,"v_0"'] \\
R \arrow[u] & B \arrow[l,"v"'] \arrow[u,"f^\#"] \\
& A \arrow[u,"g^\#"]
\end{tikzcd}
```
其中 $I^2=0$。由于 $g\circ f$ 形式光滑，我们有 $u':C\to R$，使
$$
u'\circ f^\#\circ g^\#=v\circ g^\#。
$$
我们需要找到某个 $A$-线性导数 $\delta:C\to I$，使得
$$
(u'+\delta)\circ f^\#=v，
$$
但这等价于
$$
v-u'\circ f^\#=\delta\circ f^\#
$$
是从 $B$ 到 $I$ 的 $A$-线性导数。然而，我们已经把从 $C$ 到 $I$ 的 $A$-线性导数识别为 $\operatorname{Hom}_C(\Omega^1_{C/A},I)$，并把从 $B$ 到 $I$ 的 $A$-线性导数识别为
$$
\operatorname{Hom}_B(\Omega^1_{B/A},I)\simeq\operatorname{Hom}_C(C\otimes_B\Omega^1_{B/A},I)。
$$
由映射 $C\otimes_B\Omega^1_{B/A}\to\Omega^1_{C/A}$ 诱导的映射
$$
\gamma:\operatorname{Hom}_C(\Omega^1_{C/A},I)\simeq\operatorname{Der}_A(C,I)\longrightarrow\operatorname{Der}_A(B,I)\simeq\operatorname{Hom}_C(C\otimes_B\Omega^1_{B/A},I)
$$
正好把从 $C$ 到 $B$ 的导数限制到 $B$。不过这个映射有一个收缩
$$
\rho:\operatorname{Hom}_C(C\otimes_B\Omega^1_{B/A},I)\longrightarrow\operatorname{Hom}_C(\Omega^1_{C/A},I)，
$$
因此 $\gamma$ 是满射，于是可以找到所需的 $\delta$。$\square$

下面是一个有用的推论，因为下一讲我们将用它讨论 Jacobi 判别法。

**推论 5.12（一致化参数）**：给定概形的映射 $g:X\to S$。则 $g$ 光滑，当且仅当对每个 $x\in X$，都存在一个开邻域 $x\in U\subseteq X$ 以及截面 $f_1,\ldots,f_n\in\Gamma(U,\mathcal O_U)$，使下图中的映射 $f$ 是 étale：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=7em,row sep=large]
U \arrow[r,"{f=(f_1,\ldots,f_n)}"] \arrow[dr,"{g|_U}"'] & \mathbb A^n_S \arrow[d] \\
& S
\end{tikzcd}
```
并且
$$
\left.\Omega^1_{X/S}\right|_U\simeq\bigoplus_{i=1}^nO_U\cdot df_i。
$$

*证明*：一个方向很简单，因为局部工作时，如果 $f$ 是 étale，那么由于 $\mathbb A^n_S$ 在 $S$ 上光滑，$g$ 自动光滑。

反过来，假设 $g$ 光滑。下一讲我们将看到，$\Omega^1_{X/S}$ 是有限呈示的投射模，从而是有限局部自由的。对每个 $x\in X$，我们可以选取足够小的 $x\in U\subseteq X$ 和 $V\subseteq S$，使得限制映射 $g|_U:U\to V$ 的定义域和值域都是仿射概形。记 $U=\operatorname{Spec}B$、$V=\operatorname{Spec}R$，并且 $U$ 上的层 $\Omega^1_{X/S}$ 是有限自由的。再进一步缩小后，可以得到同构
$$
\bigoplus_{i=1}^rB\cdot df_i\simeq\Omega^1_{B/R},
$$
其中 $f_i\in B$。事实上，$\Omega^1_{B/R}$ 由所有 $f_i\in B$ 的 $df_i$ 生成，因此在 $x$ 的邻域内，我们可以在这些 $df_i$ 中找到一个基。这些 $f_i$ 给出映射 $\operatorname{Spec}B\to\operatorname{Spec}A$，其中 $A=R[X_1,\ldots,X_n]$，具体为 $X_i\mapsto f_i$；它通过下图分解：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=7em,row sep=large]
U \arrow[r,"{f=(f_1,\ldots,f_n)}"] \arrow[dr,"{g|_U}"'] & \mathbb A^n_R \arrow[d] \\
& \operatorname{Spec}R
\end{tikzcd}
```

考察命题 5.11 的正合序列
$$
0\longrightarrow\Omega^1_{A/R}\otimes_AB\xrightarrow{\sim}\Omega^1_{B/R}\longrightarrow\Omega^1_{B/A}\longrightarrow0。\tag{5.13}
$$
这里第一个映射把 $dX_i$ 送到 $df_i$；由于这个第一个映射显然是同构，它在左端正合。这个序列也分裂，同样来自显式同构以及直和分解。于是命题 5.11 告诉我们 $f$ 是光滑的（因为它显然是有限呈示的）。序列 (5.13) 和推论 5.3 还告诉我们 $f$ 是非分歧的，因此 $f$ 是 étale。$\square$

**命题 5.14**：给定如下概形图：
```tikz {embedFontCss=true}
\begin{tikzcd}
Z \arrow[r,"i"] \arrow[dr,"f"'] & X \arrow[d,"g"] \\
& S
\end{tikzcd}
```
其中 $i$ 是由理想层 $I\subseteq \mathcal O_X$ 定义的闭浸入。考虑如下序列：
$$
I/I^2\xrightarrow{d}i^*\Omega^1_{X/S}\longrightarrow\Omega^1_{Z/S}\longrightarrow0。
$$

1. 如果 $f$ 形式光滑，则上述序列正合，映射 $d$ 是单射，并且这个序列局部可分裂。
2. 如果 $g$ 形式光滑，则上述序列正合、局部可分裂，并且映射 $d$ 是单射，那么 $f$ 形式光滑。

*证明*：和任何证明一样，我们局部地工作。令 $X=\operatorname{Spec}B$、$S=\operatorname{Spec}A$、$Z=\operatorname{Spec}B/J$，其中 $J\subseteq B$ 是某个理想。

对于第 1 部分，我们需要 $d$ 的一个收缩，因此建立如下提升问题：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=5em,row sep=4em]
B/J & B/J \arrow[l,"\operatorname{id}"'] \arrow[dl,dashed,"u" description,pos=0.65] & B \arrow[l,"\pi"'] \arrow[dll,dashed,bend right=12,"\widetilde v"',pos=0.25] \\
B/J^2 \arrow[u] & A \arrow[l] \arrow[u]
\end{tikzcd}
```
由于 $f$ 形式光滑，我们有虚线箭头 $u$；但是这样我们就有两个从 $B$ 到 $B/J^2$ 的提升：典范商映射 $\pi':B\to B/J^2$，把 $b$ 送到 $\overline b$，以及复合映射 $u\circ\pi$。因此得到导数
$$
\delta=\pi'-u\circ\pi:B\longrightarrow J/J^2。
$$
这进一步给出 $B$-模映射
$$
\rho':\Omega^1_{B/A}\longrightarrow J/J^2,\qquad db\longmapsto\delta(b)，
$$
以及 $B/J$-模映射
$$
\rho:B/J\otimes_B\Omega^1_{B/A}\longrightarrow J/J^2,\qquad a\otimes db\longmapsto a\delta(b)。
$$
如果 $b\in J$，则由于 $\pi(b)=0$，有 $\rho(db)=b$（模 $J$），因此 $\rho$ 是 $d$ 的一个收缩。

对于最后一部分，我们需要解决如下形式的提升问题：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=5em,row sep=4em]
R/I & B/J \arrow[l] \arrow[dl,dashed] & B \arrow[l] \arrow[dll,dashed,bend right=12,"v"',pos=0.25] \\
R \arrow[u] & A \arrow[l] \arrow[ur,"g^\#"']
\end{tikzcd}
```
其中 $I\subseteq R$ 是满足 $I^2=0$ 的某个理想。我们假设 $g^\#:A\to B$ 形式光滑，因此得到提升 $v:B\to R$；接下来修改它，使得 $v|_J=0$，这就给出所需的提升 $B/J\to R$。

$v$ 的另一个选择形如 $v+\delta$，其中 $\delta\in\operatorname{Der}_A(B,I)$，所以我们需要找到一个导数 $\delta\in\operatorname{Der}_A(B,I)$，使
$$
\delta|_J=-v|_J。
$$
然而，我们有映射
$$
\operatorname{Hom}_{B/J}(B/J\otimes_A\Omega^1_{B/A},I)
\simeq\operatorname{Hom}_B(\Omega^1_{B/A},I)
\simeq\operatorname{Der}_A(B,I)\longrightarrow\operatorname{Hom}_B(J/J^2,I)，
$$
由于假设中的序列局部可分裂，这是一个满射。因此可以把
$$
-v|_J\in\operatorname{Hom}_B(J/J^2,I)
$$
提升为某个 $\delta\in\operatorname{Der}_A(B,I)$。$\square$
