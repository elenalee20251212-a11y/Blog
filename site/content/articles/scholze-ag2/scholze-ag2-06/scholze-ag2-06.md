---
title: "代数几何 II 6：光滑性与 Jacobi 判别法"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-06
category: mathematics/algebraic-geometry/scholze-ag2
order: 6
---

# 6. 光滑性与 Jacobi 判别法

我们先从一个直到现在还遗漏的重要 Kähler 微分模命题开始。

**命题 6.1**：如果 $f:\operatorname{Spec}A\to\operatorname{Spec}R$ 形式光滑，则 $\Omega^1_{A/R}$ 是投射模。

这一点的一个直接推论是：如果 $f$ 光滑，则 $\Omega^1_{A/R}$ 是有限局部自由的，因为有限呈示投射模特别是有限投射模，而有限投射模等价于有限局部自由模。

*证明*：取 $A$-模满射 $M\twoheadrightarrow M'$，于是需要证明诱导映射
$$
\operatorname{Der}_R(A,M)\simeq\operatorname{Hom}_A(\Omega^1_{A/R},M)\longrightarrow\operatorname{Hom}_A(\Omega^1_{A/R},M')\simeq\operatorname{Der}_R(A,M')
$$
是满射。换句话说，给定
$$
\varphi_0:A\longrightarrow A[M']=A\oplus\varepsilon M',\qquad a\longmapsto a+\varepsilon\delta(a)，
$$
我们希望得到一个映射 $\varphi:A\to A[M]$，其映到 $\varphi_0$（回忆推论 5.2 把 $\operatorname{Der}_R(A,M)$ 中的导数 $\delta$ 与映射 $\varphi:A\to A[M]$ 的截面对应）。于是建立如下提升问题：
```tikz {embedFontCss=true}
\begin{tikzcd}
A[M'] \arrow[r,"\varphi_0"] \arrow[d] & A \arrow[d] \\
A[M] \arrow[r] \arrow[ur,dashed,"\varphi" description] & R
\end{tikzcd}
```
由于 $R\to A$ 形式光滑，我们有提升 $\varphi$，因而 $\varphi=\operatorname{id}_A+\varepsilon\delta$，并且 $\delta$ 映到 $\delta'$。命题得证。$\square$

回忆命题 5.14。我们想看一个具体例子。令 $S=\operatorname{Spec}R$、$X=\mathbb A^n_S=\operatorname{Spec}B$，其中
$$
B=R[X_1,\ldots,X_n]，
$$
并令 $Z=\operatorname{Spec}A=V(I)$，其中 $I=(f_1,\ldots,f_r)$ 是一个理想，且 $A\simeq B/I$。于是得到如下带正合行的交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
\bigoplus_{i=1}^rA\cdot e_i \arrow[r,"J"] \arrow[d] & \bigoplus_{j=1}^nA\cdot dX_j \arrow[d,"\sim"] \\
I/I^2 \arrow[r,"d"] & A\otimes_B\Omega^1_{B/R} \arrow[r] & \Omega^1_{A/R} \arrow[r] & 0
\end{tikzcd}
```
其中第一个竖直映射把生成元 $e_i$ 送到 $f_i\in I/I^2$。

现在观察这个图，并认出矩阵 $J$ 就是 Jacobi 矩阵：
$$
J=\left(\frac{\partial f_i}{\partial X_j}\right)_{i,j}。
$$

取 $Z$ 中对应于素理想 $\mathfrak p\subseteq A$ 的某个点 $z$，并假设 $f_1,\ldots,f_r\in I/I^2$ 构成 $I/I^2\otimes k(z)$ 的一个基。命题 5.14 蕴含，$Z$ 在 $z$ 的某个邻域内光滑，当且仅当序列 (6.2) 的底行在左端正合（即第一个映射是单射），并且把所有对象张量 $-\otimes_AA_{\mathfrak p}$ 后局部分裂。下面的引理 6.3 将说明，这等价于把序列 (6.2) 张量 $-\otimes_Ak(z)$ 后在左端正合；而这又等价于 $J(z)$ 是单射，也就是说 $J(z)$ 具有最大秩 $r$。

**引理 6.3**：设 $A$ 是局部环，$M:A^r\to A^n$ 是一个 $A$-线性矩阵。则 $M$ 是单射且可分裂，当且仅当
$$
M\otimes_Ak:A^r\otimes_Ak\longrightarrow A^n\otimes_Ak
$$
是单射，其中 $k$ 是 $A$ 的剩余域。

*证明*：如果 $M$ 是单射且可分裂，那么 $M\otimes_Ak$ 是单射。现在反过来假设 $M\otimes_Ak$ 是单射，于是 $r\leq n$，并且不妨设 $M$ 具有如下形式：
$$
M=\begin{pmatrix}M_1\\M_2\end{pmatrix},
$$
其中 $M_1$ 是一个 $r\times r$ 矩阵，并且 $M_1$ 在 $k$ 中的行列式非零。由于 $A$ 是局部环，这意味着 $M_1$ 可逆，因为 $M_1$ 的行列式属于 $A^\times$。于是有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
A^r \arrow[r,"M"] \arrow[dr,"M_1^{-1}"'] & A^n \\
& A^r \arrow[u,"N"']
\end{tikzcd}
```
其中
$$
N=\begin{pmatrix}1&0&\cdots&0\\0&\ddots&&\vdots\\0&&1&0\\ *&*&\cdots&*
\end{pmatrix}。
$$
显然 $N$ 有一个分裂。$\square$

上面的引理和图 (6.2) 导出了经典的光滑性判别法。

**定理 6.4（Jacobi 判别法）**：给定如下概形图：
```tikz {embedFontCss=true}
\begin{tikzcd}
Z \arrow[r,"i"] \arrow[dr,"f"'] & \mathbb A^n_R \arrow[d,"j"] \\
& \operatorname{Spec}R
\end{tikzcd}
```
其中 $i$ 是局部有限呈示的闭浸入。对任意 $z\in Z$，$f$ 在 $z$ 处光滑，当且仅当 $Z=V(f_1,\ldots,f_r)$ 在 $z$ 附近，并且 Jacobi 矩阵
$$
J(z)=\left(\frac{\partial f_i}{\partial X_j}\right)(z)
$$
的秩为 $r$。

*证明*：引理 6.3 以及此前的讨论说明，如果 $f$ 光滑，那么 Jacobi 矩阵具有这个性质。关于反方向，写成 $Z=V(f_1,\ldots,f_r)$，置
$$
I=(f_1,\ldots,f_r)\subseteq R[X_1,\ldots,X_n]=B，\qquad S=\operatorname{Spec}R，\qquad A=B/I。
$$
于是（局部地）得到如下带正合行的序列：
```tikz {embedFontCss=true}
\begin{tikzcd}
0 \arrow[r] & \bigoplus_{i=1}^rA\cdot f_i \arrow[r,"J"] \arrow[d] & \bigoplus_{j=1}^nA\cdot dX_j \arrow[d,"\sim"] \arrow[r] & \Omega^1_{A/R} \arrow[r] & 0 \\
& I/I^2 \arrow[r,"d"] & A\otimes_B\Omega^1_{B/R}
\end{tikzcd}
```
其中 $J=(\partial f_i/\partial X_j)$ 是 Jacobi 矩阵。点 $x\in X$ 对应于 $A$ 中的素理想 $\mathfrak p$，我们的假设蕴含 $J\otimes_Ak(\mathfrak p)$ 是单射，因此左侧竖直箭头是同构，并且 $d$ 在 $x$ 处是单射且局部分裂。将这个分裂推广到某个邻域，再使用命题 5.14 的第 2 部分，即可完成证明。$\square$

注意，在上述证明中我们确实使用了投射性来得到分裂，从而完成论证。现在陈述命题 5.11 的一个推论。

**推论 6.5**：设 $f:X\to Y$ 是 $S$ 上概形范畴中的一个映射。如果 $f$ 形式 étale，则映射
$$
f^*\Omega^1_{Y/S}\longrightarrow\Omega^1_{X/S},\qquad da\longmapsto df^\#(a)
$$
是同构。

*证明*：映射 $f$ 形式 étale，因此它形式光滑且形式非分歧。利用前一个条件和命题 5.11，我们得到所需映射是单射；而 $f$ 形式非分歧，结合推论 5.10，说明命题 5.11 的正合序列中的最后一项为零。$\square$

**引理 6.6**：设 $f:X\to S$ 形式 étale，$x\in X$，$s=f(x)$，并且
$$
k=k(s)\simeq k(x)。
$$
则
$$
\widehat{O}_{S,s}=\varprojlim_nO_{S,s}/\mathfrak m_{S,s}^n\longrightarrow\widehat{O}_{X,x}=\varprojlim_nO_{X,x}/\mathfrak m_{X,x}^n
$$
是同构。

*证明*：考虑范畴 $\mathcal C_{\leq n}$，其对象是满足 $\mathfrak m_A^n=0$ 的局部环 $(A,\mathfrak m_A)$，连同一个同构
$$
\iota:k\xrightarrow{\sim}A/\mathfrak m_A，
$$
并且态射是与这些 $\iota$ 相容的局部环同态。例如，$\mathcal O_{S,s}/\mathfrak m_{S,s}^n$ 和 $\mathcal O_{X,x}/\mathfrak m_{X,x}^n$ 都自然地是 $\mathcal C_{\leq n}$ 的对象。考虑可表函子
$$
F_n=\operatorname{Hom}_{\mathcal C_{\leq n}}(\mathcal O_{X,x}/\mathfrak m_{X,x}^n,-)，\qquad
G_n=\operatorname{Hom}_{\mathcal C_{\leq n}}(\mathcal O_{S,s}/\mathfrak m_{S,s}^n,-)。
$$
还有一个自然变换 $\eta:F_n\Rightarrow G_n$，把 $\varphi$ 送到 $\varphi\circ f^\#$。我们要证明对每个 $n$ 它都是同构，因此只需使用 $\mathcal C_{\leq n-1}$ 是 $\mathcal C_{\leq n}$ 的满子范畴这一显然事实，通过归纳证明 $\eta$ 是双射。当 $n=1$ 时，这正是 $k(s)\simeq k(x)$ 这一事实，所以考虑归纳步骤。

取 $A\in\mathcal C_{\leq n}$，令
$$
A'=A/\mathfrak m_A^{n-1}\in\mathcal C_{\leq n-1}。
$$
现在考察
$$
\eta:F_n(A')\longrightarrow G_n(A')，
$$
根据归纳假设它是双射，因为 $F_n(A')=F_{n-1}(A')$ 且 $G_n(A')=G_{n-1}(A')$。然而有如下同构：
$$
F_n(A)\simeq F_n(A')\times_{G_n(A')}G_n(A)。
$$
这个同构来自如下提升问题，而该问题由 $f$ 形式 étale 唯一地解出：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
A' & \mathcal O_{X,x} \arrow[l] \arrow[dl,dashed] \\
A \arrow[u] & \mathcal O_{S,s} \arrow[l] \arrow[u,"f^\#"']
\end{tikzcd}
```
这说明 $\eta$ 是自然同构，于是表示这些函子的对象同构。由于这些对象正是定义完备化的图中的对象，所以 $\mathcal O_{X,x}$ 与 $\mathcal O_{S,s}$ 在各自极大理想处的完备化同构。$\square$

现在开始考虑域上的光滑概形。下面的命题是习题 5.2。

**命题 6.7**：设 $k$ 是域，$f:X\to\operatorname{Spec}k$，则以下条件等价：

1. 映射 $f$ 是 étale 的；
2. 映射 $f$ 是非分歧的；
3. 映射 $f$ 光滑且局部拟有限；
4. 概形 $X$ 是不交并
   $$
   X=\coprod\operatorname{Spec}l，
   $$
   其中 $l$ 是 $k$ 的有限可分域扩张。

**定理 6.8**：设 $k$ 是一个域，且 $f:X\to\operatorname{Spec}k$。以下条件等价：

1. 映射 $f$ 是光滑的；
2. 映射 $f$ 是几何正则的；
3. 对某个 $k$ 的代数闭域扩张 $K$，$X_K$ 是正则概形。

这里，映射 $f:X\to\operatorname{Spec}k$ 称为几何正则的，是指对 $k$ 的所有代数闭域扩张 $K$，$X_K=X\times_{\operatorname{Spec}k}\operatorname{Spec}K$ 都是正则概形，也就是说它的所有茎都是正则环。

为了证明这个定理，我们需要一些交换代数事实。

**命题 6.9（交换代数事实）**：设 $A$ 是局部 Noether 环。

1. 环 $A$ 正则，当且仅当其完备化
   $$
   \widehat A=\varprojlim_nA/\mathfrak m_A^n
   $$
   是正则的。
2. 如果映射 $A\to B$ 是局部且平坦的，并且 $B$ 正则，则 $A$ 正则。
3. 如果 $A$ 正则，则对所有素理想 $\mathfrak p\subseteq A$，$A_{\mathfrak p}$ 都正则。

*定理 6.8 的证明*：为了证明第 1 部分蕴含第 2 部分，可以假设 $k$ 代数闭，因为只需进行底变换。于是局部地，$g:X\to\mathbb A^n_k$ 是 étale 的（由推论 5.12）。取 $x\in X$，不妨由命题 6.9 的第 3 部分假设 $x$ 是闭点。于是
$$
k\simeq k(x)\simeq k(g(x))，
$$
这结合映射 $g$ 的 étale 性与引理 6.7，给出
$$
\widehat \mathcal O_{X,x}\simeq\widehat \mathcal O_{\mathbb A^n_k,g(x)}\simeq k[[t_1,\ldots,t_n]]，
$$
这显然是正则的。命题 6.9 的第 1 部分因此蕴含 $\mathcal O_{X,x}$ 正则。

第 2 部分蕴含第 3 部分是清楚的。现在假设第 3 部分成立。我们声称，在这种情形下，$f$ 光滑当且仅当
$$
f_K:X_K\longrightarrow\operatorname{Spec}K
$$
光滑。不妨取 $X=\operatorname{Spec}A$，并令 $A_K=A\otimes_kK$，于是
$$
\Omega^1_{A/k}\otimes_kK\simeq\Omega^1_{A_K/K}。
$$
特别地，$\Omega^1_{A/k}$ 局部有限秩自由，当且仅当 $\Omega^1_{A_K/K}$ 局部有限秩自由。现在需要一个小引理。

**引理 6.10**：设 $A\to B$ 忠实平坦，$M$ 是一个 $A$-模。

1. $M$ 是有限型（分别有限呈示）的，当且仅当 $M\otimes_AB$ 是有限型（分别有限呈示）的 $B$-模。
2. $M$ 在 $A$ 上平坦，当且仅当 $M\otimes_AB$ 在 $B$ 上平坦。

*证明*：对于第 1 部分，一个方向显然。反过来，写成
$$
M=\varinjlim N，
$$
其中 $N\subseteq M$ 遍历 $M$ 的有限生成子模。由于滤过余极限与张量积交换，
$$
M\otimes_AB\simeq\varinjlim(N\otimes_AB)=N'\otimes_AB。
$$
注意 $N'$ 是有限生成的；再利用 $A\to B$ 忠实平坦，得到 $M=N'$。

第 2 部分的一个方向同样显然。现在假设 $M\otimes_A-$ 是正合的。由忠实平坦性，$M\otimes_A-$ 正合，当且仅当 $B\otimes_AM\otimes_A-$ 正合；而后者可以写成
$$
B\otimes_AM\otimes_A-\simeq(B\otimes_AM)\otimes_B(B\otimes_A-)。
$$
其中 $B\otimes_AM$ 在 $B$ 上平坦，而 $B\otimes_A-$ 也是正合的。$\square$

继续证明定理 6.8。我们要证明 $f$ 光滑，当且仅当 $f_K$ 光滑。如果 $f$ 光滑，则 $f_K$ 显然光滑。于是设 $f_K$ 光滑，因而 $\Omega^1_{A_K/K}$ 局部有限秩自由。令 $g:X\to\mathbb A^n_k$ 是一个闭浸入，对应理想 $I$。根据命题 5.14，$f$ 光滑，当且仅当下面的序列正合且局部分裂：
$$
0\longrightarrow I/I^2\xrightarrow{d}g^*\Omega^1_{k[X_1,\ldots,X_n]/k}\longrightarrow\Omega^1_{A/k}\longrightarrow0。
$$
但由于 $\Omega^1_{A/k}$ 局部自由，这等价于要求 $d$ 单射。然而这又等价于映射
$$
d_K:I_K/I_K^2\longrightarrow g_K^*\Omega^1_{K[X_1,\ldots,X_n]/K}
$$
单射。由于 $f_K$ 光滑，这确实成立，证明完成。$\square$

现在再给出一个我们将要使用的一般定理。

**定理 6.11**：设 $k$ 是一个域，$X$ 是一个在 $k$ 上局部有限型的概形。取 $X$ 中的闭点 $x$，假设 $k(x)$ 是 $k$ 的可分域扩张且 $\mathcal O_{X,x}$ 正则，则 $X$ 在 $x$ 的某个邻域内光滑。

*证明*：域扩张 $k(x)/k$ 可分，因此映射 $\operatorname{Spec}k(x)\to\operatorname{Spec}k$ 是 étale 的，由命题 5.14 得到正合列
$$
0\longrightarrow\mathfrak m_{X,x}/\mathfrak m_{X,x}^2\longrightarrow k(x)\otimes_{\mathcal O_{X,x}}(\Omega^1_{X/k})_x\longrightarrow\Omega^1_{k(x)/k}\longrightarrow0。
$$
由于该域扩张可分，利用推论 5.3 和命题 6.7 可知 $\Omega^1_{k(x)/k}=0$，于是
$$
\mathfrak m_{X,x}/\mathfrak m_{X,x}^2\simeq k(x)\otimes_{\mathcal O_{X,x}}(\Omega^1_{X/k})_x。
$$

取一个闭浸入 $g:X\hookrightarrow\mathbb A^n_k$，对应理想为 $I$。于是有正合列
$$
I/I^2\longrightarrow g^*\Omega^1_{\mathbb A^n_k/k}\longrightarrow\Omega^1_{X/k}\longrightarrow0。
$$
令
$$
d=\dim_{k(x)}\mathfrak m_{X,x}/\mathfrak m_{X,x}^2=\dim \mathcal O_{X,x}，
$$
其中后一等式来自 $\mathcal O_{X,x}$ 是正则环这一事实。取 $f_1,\ldots,f_{n-d}\in I$，使得 $df_i$ 张量到 $k(x)$ 后线性无关。定义
$$
X'=V(f_1,\ldots,f_{n-d})。
$$
显然 $X\subseteq X'$，并且由刚才选取的基的线性无关性（利用 Jacobi 判别法），可知 $X'$ 光滑且维数为 $d$。由已经证明的结论，$\mathcal O_{X',x}$ 是维数为 $d$ 的正则局部环；而且有维数均为 $d$ 的正则局部环满射
$$
\mathcal O_{X',x}\twoheadrightarrow \mathcal O_{X,x}，
$$
因此它是同构。这说明在 $x$ 的某个邻域内 $X=X'$。$\square$

现在给出我们许久以来一直承诺的一个光滑性判别准则。

**定理 6.12**：设 $f:X\to S$ 是局部有限呈示的映射，则以下条件等价：

1. 映射 $f$ 光滑；
2. 映射 $f$ 平坦且具有光滑纤维；
3. 映射 $f$ 平坦且具有光滑几何纤维。

这里，映射 $X\to S$ 具有光滑几何纤维，是指对所有代数闭域 $k$ 以及所有映射 $\operatorname{Spec}k\to S$，映射
$$
X\times_S\operatorname{Spec}k\longrightarrow\operatorname{Spec}k
$$
光滑。

同样，我们需要一个平坦性的局部判别法，因此先陈述如下。

**定理 6.13（平坦性的局部判别法）**：设 $(C,\mathfrak m)$ 是局部 Noether 环，$M$ 是一个 $C$-模。则 $M$ 平坦，当且仅当乘法映射
$$
\mathfrak m\otimes_CM\longrightarrow M
$$
是单射。

*定理 6.12 的证明*：第 3 部分蕴含第 2 部分，只是光滑性的下降。

为了证明第 1 部分与第 2 部分等价，先把问题归约到局部情形。令 $S=\operatorname{Spec}R$、$X=\operatorname{Spec}A$，并写成
$$
A=B/I，\qquad B=R[X_1,\ldots,X_n]，
$$
其中 $I\subseteq B$ 是有限生成理想。我们甚至可以把所有环都归约到 Noether 环的情形：回忆，如果环映射 $A\to R$ 是有限呈示的，则存在一个 Noether 环 $R_0$ 和一个有限呈示环映射 $A_0\to R_0$，使
$$
A_0\otimes_{R_0}R=A。
$$

先假设第 1 部分成立。局部地，有
$$
X=V(f_1,\ldots,f_r)\subseteq V(f_1,\ldots,f_i)=:X_i\subseteq\mathbb A^n_S,\qquad i\leq r，
$$
其中根据 Jacobi 判别法，这些闭子概形都在 $S$ 上光滑。把它作为归纳步骤，于是只需证明 $f:X\to S$ 平坦且具有光滑纤维。但 $f$ 已经光滑，因而平坦，所以我们实际上只需证明光滑纤维条件。

取 $x\in X$，假设 $X$ 在 $S$ 上平坦且光滑，并取 $t\in\Gamma(X,\mathcal O_X)$，使得 $dt\neq0$（在 $\Omega^1_{X/S}\otimes k(s)$ 中），且 $t(x)=0$。则
$$
Z=V(t)\longrightarrow S
$$
平坦且光滑。令 $s=f(x)$，于是有正合列
$$
0\longrightarrow K\longrightarrow \mathcal O_{X,x}\longrightarrow \mathcal O_{Z,x}\longrightarrow0。
$$
我们需要证明
$$
\mathfrak m_{S,s}\otimes_{\mathcal O_{S,s}}\mathcal O_{Z,x}\longrightarrow \mathcal O_{Z,x}
$$
是单射。然而我们知道 $\mathcal O_{X,x}$ 在 $\mathcal O_{S,s}$ 上平坦，因此由蛇引理和上面给出的平坦性局部判别法（定理 6.13），只需证明余核上的映射是单射。换句话说，需要证明
$$
K/\mathfrak m_{S,s}K\longrightarrow \mathcal O_{X,x}/\mathfrak m_{S,s}\mathcal O_{X,x}
$$
是单射。这个映射嵌入如下交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
K/\mathfrak m_{S,s}K \arrow[r,hook] \arrow[d,"t"] & \mathcal O_{X,x}/\mathfrak m_{S,s}\mathcal O_{X,x} \arrow[d,"t"] \\
\mathcal O_{X_s,x} \arrow[r,"\sim"] & \mathcal O_{X_s,x}
\end{tikzcd}
```
其中 $t$ 是单射，因为 $t\neq0$，而 $\mathcal O_{X_s,x}$ 是正则环，因而是整环。

现在假设第 2 部分。仍令 $A,B,R$ 如上。我们需要证明，在 $x\in X$（令 $s=f(x)\in S$）的邻域内，下面序列的底行在左端正合且局部分裂，即 Jacobi 矩阵 $J$ 的秩为 $r$：
$$
\bigoplus_{i=1}^rA\cdot e_i\xrightarrow{J}A\otimes_B\Omega^1_{B/R}\longrightarrow\Omega^1_{A/R}\longrightarrow0，
$$
其中 $t_1,\ldots,t_r\in I$ 构成 $I/I^2\otimes k(x)$ 的一个基。注意，张量到纤维后的序列底行
$$
\bigoplus_{i=1}^rA_s\cdot t_i\xrightarrow{J_s}A_s\otimes_{B_s}\Omega^1_{B_s/k(s)}\longrightarrow\Omega^1_{A_s/k(s)}\longrightarrow0
$$
在左端正合且局部分裂，其中
$$
A_s=A\otimes_Rk(s)，\qquad B_s=B\otimes_Rk(s)=k(s)[X_1,\ldots,X_n]，\qquad J=\ker(B_s\to A_s)。
$$
另一方面，把定义理想 $I$ 的正合列 $I\to B\to A$ 在 $R$ 上与 $k(s)$ 张量，得到
$$
J\simeq I\otimes_Rk(s)。
$$
而 $I/I^2\otimes_Rk(s)\simeq J/J^2$，这就说明 $I/I^2$ 的秩为 $r$，从而完成证明。$\square$
