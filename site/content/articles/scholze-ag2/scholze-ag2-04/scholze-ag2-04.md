---
title: "代数几何 II 4：光滑性"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-04
category: mathematics/algebraic-geometry/scholze-ag2
order: 4
---

# 4. 光滑性

今天我们讨论光滑性。关于光滑性的部分直觉应当来自切空间的研究。我们在上学期的习题 11.4(i) 中看到，域 $k$ 上概形的切空间自然同构于从 $\operatorname{Spec}k[\varepsilon]/\varepsilon^2$ 出发的映射集合。这是一阶加厚的一个例子，具体如下。

**定义 4.1**：概形的闭浸入 $i:S_0\to S$ 称为 $S_0$ 的一阶加厚（分别称为 $n$ 阶加厚），如果相应的理想层
$$
I=\ker\bigl(i^\#:\mathcal O_S\longrightarrow i_*\mathcal O_{S_0}\bigr)
$$
满足 $I^2=0$（分别满足 $I^{n+1}=0$）。

局部地，我们有 $\operatorname{Spec}A_0\subseteq\operatorname{Spec}A$，其中 $A_0=A/I$，并且 $I^2=0$（分别为 $I^{n+1}=0$）。在交换代数中，第一种情形称为平方零扩张。如果存在截面
$$
s:S\longrightarrow S_0,\qquad s\circ i=\operatorname{id}_{S_0},
$$
则称映射 $i$ 是分裂的。

**备注 4.2**：$S_0$ 的分裂一阶加厚的集合与拟凝聚 $\mathcal O_{S_0}$-模的集合之间存在一个双射。一方面的映射把加厚 $S$ 送到它的理想子层；反方向的映射把拟凝聚模 $M$ 送到相对谱 $\operatorname{Spec}(\mathcal O_{S_0}[M])$。注意，对任意拟凝聚 $\mathcal O_{S_0}$-模 $M$，定义
$$
\mathcal O_{S_0}[M]=\mathcal O_{S_0}\oplus M,
$$
则通过如下映射，$\mathcal O_{S_0}[M]$ 是一个拟凝聚 $\mathcal O_{S_0}$-代数：
$$
(f,m)\cdot(g,n)=(fg,fn+gm)。
$$
我们应当把它理解成 $(f+m\varepsilon)(g+n\varepsilon)$，其中 $\varepsilon^2=0$。

还要注意，存在非分裂的平方零扩张，例如
$$
\mathbb Z/p^2\mathbb Z\longrightarrow\mathbb Z/p\mathbb Z。
$$

**定义 4.3**：设 $f:X\to S$ 是概形的一个态射。如果对于所有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0"] \arrow[d,hook,"i"'] & X \arrow[d,"f"] \\
T \arrow[r,"u"'] \arrow[ur,dashed,"\widetilde u" description] & S
\end{tikzcd}
```
其中 $i:T_0\hookrightarrow T$ 是仿射概形的一阶加厚，都存在提升 $u:T\to X$ 使整个图交换，则称 $f$ 是形式光滑的；若恰好存在一个这样的提升，则称 $f$ 是形式 étale 的；若至多存在一个这样的提升，则称 $f$ 是形式非分歧的。

形式光滑性本质上就是说，把映射延拓到一阶加厚不存在障碍。

**备注 4.4**：等价地，我们可以用 $n$ 阶加厚而不是一阶加厚来定义形式光滑性（形式 étale 性、形式非分歧性）。事实上，由于一个 $n$ 阶加厚可以分解为 $n$ 个一阶加厚的复合，这个等价性是清楚的。因此，这个定义确实是光滑映射的定义，而不仅仅是一次可微映射的定义。

显然，形式 étale 等价于形式光滑与形式非分歧的合取。

**例 4.5**：现在给出一些属于上述映射类的映射例子。

1. 开浸入是形式 étale 的。事实上，若 $f:X\to S$ 是开浸入，则我们知道，映射 $T\to S$ 因子分解过 $X$，当且仅当 $f(|T|)\subseteq|X|$。由于一阶加厚的 $T$ 与 $T_0$ 的底层拓扑空间相同，结论随即得到。

2. 闭浸入是形式非分歧的。只需注意，$f:X\to S$ 是闭浸入意味着，对于任意概形 $T$，$X(T)\to S(T)$ 在 $T$-值点上是单射，因而 $f$ 形式非分歧。我们还可以明确给出闭浸入并非形式 étale（即不同时形式光滑）的例子。考虑闭浸入
   $$
   \operatorname{Spec}(\mathbb Z/2)\longrightarrow\operatorname{Spec}\mathbb Z，
   $$
   则下图中不存在虚线箭头：
   ```tikz {embedFontCss=true}
   \begin{tikzcd}
   \mathbb Z \arrow[r] \arrow[d] & \mathbb Z/4 \arrow[d] \\
   \mathbb Z/2 \arrow[r,"\operatorname{id}"'] \arrow[ur,dashed] & \mathbb Z/2
   \end{tikzcd}
   ```
   这里所有映射都是典范商映射或恒等映射。

3. 自然映射 $X=\mathbb A^n_S\to S$ 是形式光滑的。为了验证这一点，我们可以假设 $S=\operatorname{Spec}\mathbb Z$，因为我们将看到这些映射类在底变换下都稳定。给定 $T_0=\operatorname{Spec}A_0$、$T=\operatorname{Spec}A$ 以及一个满射 $A\twoheadrightarrow A_0$，映射
   $$
   u_0:T_0\longrightarrow\mathbb A^n_{\mathbb Z}=\operatorname{Spec}\mathbb Z[X_1,\ldots,X_n]
   $$
   恰好对应于 $A_0$ 中所选取的一组元素 $x_1,\ldots,x_n\in A_0$。取 $x_1,\ldots,x_n$ 在 $A$ 中的提升 $\widetilde{x}_1,\ldots,\widetilde{x}_n$，并令 $u:T\to X$ 由 $X_1,\ldots,X_n$ 分别映到这些提升来定义；由于 $A\twoheadrightarrow A_0$ 满射，这总是可以做到。由于 $A\twoheadrightarrow A_0$ 不一定是单射，$u$ 可能不唯一。

4. 如果 $R$ 是完美的 $\mathbb F_p$-代数，则
   $$
   \operatorname{Spec}R\longrightarrow\operatorname{Spec}\mathbb F_p
   $$
   是形式 étale 的。这是习题 4.3。这里，$\mathbb F_p$-代数 $R$ 称为完美的，是指 Frobenius 映射
   $$
   R\longrightarrow R,\qquad x\longmapsto x^p
   $$
   是同构。

5. 设 $A$ 是一个环，$a\in A^\times$，且 $n\in\mathbb Z$ 在 $A$ 中可逆。则典范映射
   $$
   \operatorname{Spec}A[X]/(X^n-a)\longrightarrow\operatorname{Spec}A
   $$
   是有限的并且形式 étale。这是习题 5.1。

**命题 4.6**：形式光滑、形式 étale 和形式非分歧映射的类满足底变换（BC）、复合（COMP）、乘积（PROD）、源上的局部性（LOCS）以及目标上的局部性（LOCT）。此外，设 $g:Y\to X$ 是概形的一个任意态射，$f:X\to S$ 是形式非分歧映射。如果 $f\circ g$ 形式光滑（分别为形式 étale、形式非分歧），那么 $g$ 形式光滑（分别为形式 étale、形式非分歧）。

*证明*：这些映射类满足 BC、COMP 和 PROD，直接由定义得到。形式 étale 和形式非分歧映射满足 LOCS 和 LOCT，也是一个初等练习。另一方面，要证明（非有限呈示的）形式光滑映射满足 LOCS 和 LOCT，实际上非常困难。在后一种情形中，我们需要形式光滑性的另一个刻画，以及 Raynaud–Gruson 的一个大定理（见定理 7.3）。

对于命题的最后一部分，我们证明形式光滑的情形，其他情形的论证类似。假设 $f\circ g$ 形式光滑。我们要证明这蕴含 $g$ 也形式光滑。设有如下交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0"] \arrow[d,hook,"i"'] & Y \arrow[d,"g"] \\
T \arrow[r,"v"'] \arrow[ur,dashed,"u" description] & X
\end{tikzcd}
```
由于 $f\circ g$ 形式光滑，涉及 $f\circ g$ 的相应图存在提升 $u:T\to Y$，于是得到
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0"] \arrow[d,hook,"i"'] & Y \arrow[d,"f\circ g"] \\
T \arrow[ur,dashed,"u" description] \arrow[r,"v"'] & S
\end{tikzcd}
```
固定这样一个 $u:T\to Y$，并声称它就是第一个图中所需的提升。我们只需检验使用这个 $u$ 时原提升问题的交换性。为此考察下图：
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0"] \arrow[d,hook,"i"'] & X \arrow[d,"f"] \\
T \arrow[r,"v"'] \arrow[ur,dashed,"g\circ u" description] & S
\end{tikzcd}
```
由于 $f$ 形式非分歧，使这个图交换的提升 $T\to X$ 至多有一个。但 $v$ 和 $g\circ u$ 都是这样的映射，因此二者相等。于是原图交换，命题得证。$□$

**定义 4.7**：概形的态射 $f:X\to S$ 称为光滑（分别称为 étale、非分歧），如果 $f$ 形式光滑（分别形式 étale、形式非分歧），并且 $f$ 局部有限呈示（分别局部有限呈示、局部有限型）。

**备注 4.8**：在文献 [5] 中，非分歧映射还被要求局部有限呈示，但这会排除某些理想层不是局部有限生成的闭浸入。我们遵循文献 [8] 的约定。

回忆如下定义。

**定义 4.9**：态射 $f:X\to S$ 称为局部有限型（分别称为局部有限呈示），如果下列等价条件之一成立：

1. 对于 $X$ 中映到 $S$ 中某个 $\operatorname{Spec}R$ 的任意仿射开集 $U=\operatorname{Spec}A\subseteq X$，$A$ 是有限生成的（分别有限呈示的）$R$-代数。
2. 存在 $X=\bigcup_iU_i=\bigcup_i\operatorname{Spec}(A_i)$ 的一个仿射覆盖，其中每个 $U_i$ 映到 $S$ 中的某个 $\operatorname{Spec}R_i$，并且 $A_i$ 是有限生成的（分别有限呈示的）$R_i$-代数。

**备注 4.10**：如果再假设 $f$ 拟紧（分别为 qcqs），那么 $f$ 实际上是有限型（分别有限呈示）的。这两个映射类都满足 BC、COMP、PROD、LOCS 和 LOCT。这里 qcqs 是 “quasi-compact and quasi-separated”（拟紧且拟分离）的缩写；我们将它作为概形和概形映射的形容词使用。

**推论 4.11**：光滑映射、étale 映射和非分歧映射的类都满足 BC、COMP、PROD、LOCS 和 LOCT。

上面施加的有限性条件使这些结论的证明成为可能。

**例 4.12**：设 $k$ 为一个域（或环），并令 $T_0=\operatorname{Spec}k$。设 $X$ 是一个 $k$-概形，$f:X\to\operatorname{Spec}k$，且
$$
T_0\subseteq T=\operatorname{Spec}k[\varepsilon]/\varepsilon^2。
$$
注意，我们有一个把 $\varepsilon$ 送到 $0$ 的映射 $k[\varepsilon]/\varepsilon^2\to k$，它在谱上诱导出所需的包含。固定一个 $k$-点
$$
u_0:\operatorname{Spec}k\longrightarrow X\in X(k)。
$$
如果概形 $X$ 形式光滑（即基态射 $f$ 光滑），则存在映射 $u:T\to X$，使下图交换：
```tikz {embedFontCss=true}
\begin{tikzcd}
T_0 \arrow[r,"u_0=x"] \arrow[d,hook] & X \arrow[d] \\
T \arrow[ur,"u" description] \arrow[r] & \operatorname{Spec}k
\end{tikzcd}
```
提升 $u$ 可以理解为给点 $u_0:\operatorname{Spec}k\to X$ 赋予一个切方向。如果进一步假设 $f$ 有限呈示，则它实际上是光滑的。

在这个例子中，$T_0\to T$ 是分裂的，所以我们总能得到一个提升；但这里的映射集合是我们现在要更详细研究的对象。

**定义 4.13**：令 $k,X,T_0,T$ 如上，并令 $x\in X(k)$ 是 $X$ 的一个 $k$-点。$X$ 在 $x$ 处的切空间定义为
$$
T_xX=\{\text{映射 }u:T\to X\mid \text{上述图交换}\}。
$$

我们来计算它。不妨设 $X=\operatorname{Spec}A$，其中 $A$ 是一个 $k$-代数。点 $x$ 对应于映射 $\varphi:A\to k$，而 $u$ 对应于一个作为 $k$-代数映射、提升 $\varphi$ 的映射
$$
\widetilde\varphi:A\longrightarrow k[\varepsilon]/\varepsilon^2\cong k\oplus k\varepsilon。
$$
由此可知，对于某个映射 $d:A\to k$，可以写成
$$
\widetilde\varphi(a)=\varphi(a)+d(a)\varepsilon。
$$
然后利用 $\widetilde\varphi$ 是 $k$-代数映射这一事实，可以推出 $d$ 具有以下性质：

1. 对所有 $\lambda\in k$、$a\in A$，有 $d(\lambda a)=\lambda d(a)$。
2. 对所有 $a,b\in A$，有 $d(a+b)=d(a)+d(b)$。
3. 对所有 $a,b\in A$，有 $d(ab)=\varphi(a)d(b)+\varphi(b)d(a)$。

上面的性质 1 和 2 就是 $k$-线性，而性质 3 通常称为 Leibniz 法则（按照微积分 I 的术语）。

**定义 4.14**：设 $R\to A$ 是环映射，$M$ 是一个 $A$-模。取值于 $M$ 的、$A$ 关于 $R$ 的一个导数，是一个 $R$-线性映射
$$
d:A\longrightarrow M
$$
（不是 $A$-模映射），满足对所有 $a,b\in A$ 都有
$$
d(ab)=ad(b)+bd(a)，
$$
即 $d$ 满足 Leibniz 法则。

事实上，存在一个泛导数，从而存在一个泛 $A$-微分模。

**命题 4.15**：设 $R\to A$ 是环映射。则存在一个 $A$-模 $\Omega^1_{A/R}$ 以及一个 $A/R$ 的泛导数
$$
d:A\longrightarrow\Omega^1_{A/R},
$$
即任意 $R$-导数 $d':A\to M$ 都唯一地经由 $\Omega^1_{A/R}$ 因子分解。特别地，有函子性同构
$$
\operatorname{Der}_R(A,M)\simeq\operatorname{Hom}_A(\Omega^1_{A/R},M)。
$$
我们称 $\Omega^1_{A/R}$ 为 $A$-模的 Kähler 微分模。

*证明*：这个证明纯粹是形式的。令 $\Omega^1_{A/R}$ 为由所有 $a\in A$ 的符号 $d(a)$ 自由生成的 $A$-模，并对下列关系取商：对所有 $a,b\in A$ 和 $\lambda\in R$，
$$
d(\lambda a)=\lambda d(a),\qquad d(a+b)=d(a)+d(b),\qquad d(ab)=ad(b)+bd(a)。
$$

我们得到如下推论。

**推论 4.16**：在例 4.12 的情形中，
$$
T_xX=\operatorname{Der}_k(A,k)\simeq\operatorname{Hom}_A(\Omega^1_{A/k},k)\simeq\operatorname{Hom}_k\bigl(\Omega^1_{A/k}\otimes_{A,\varphi}k,k\bigr)=\bigl(\Omega^1_{A/k}\otimes_{A,\varphi}k\bigr)^\vee。
$$

**例 4.17**：令
$$
Z=\operatorname{Spec}k[X,Y]/(XY)，
$$
它就是 $X$ 轴和 $Y$ 轴的并，并令 $x=(0,0)$。那么 $T_xZ$ 是什么？注意，映射
$$
\widetilde\varphi:k[X,Y]/(XY)\longrightarrow k[\varepsilon]/\varepsilon^2
$$
必须把 $X$ 送到 $a\varepsilon$、把 $Y$ 送到 $b\varepsilon$，其中 $a,b\in k$。于是我们可以看到 $T_xZ$ 是二维的。事实上，它同构于 $T_x\mathbb A^2_k$，这似乎有些违反直觉。

然而，现在考虑由 $X,Y\mapsto\varepsilon$ 给出的映射 $u_0:\operatorname{Spec}k[\varepsilon]/\varepsilon^2\to Z$，并尝试把它延拓为映射
$$
u:\operatorname{Spec}k[\varepsilon]/\varepsilon^3\longrightarrow\operatorname{Spec}k[\varepsilon]/\varepsilon^2\longrightarrow Z。
$$
后一个映射将由环映射
$$
k[X,Y]/(XY)\longrightarrow k[\varepsilon]/\varepsilon^3，
$$
其中 $X\mapsto\varepsilon+a\varepsilon^2$、$Y\mapsto\varepsilon+b\varepsilon^2$，给出。但是此时 $0=XY\mapsto\varepsilon^2\ne0$，矛盾。因此 $u_0$ 不存在这样的提升。这说明 $Z$ 在 $k$ 上不是光滑的。

现在我们来计算一些 Kähler 微分模。

**命题 4.18**：设 $R\to A$、$R\to S$ 和 $A\to B$ 是环映射，则满足以下性质：

1. 
   $$
   \Omega^1_{A\otimes_R S/S}\simeq\Omega^1_{A/R}\otimes_R S。
   $$
2. 序列
   $$
   \Omega^1_{A/R}\otimes_A B\longrightarrow\Omega^1_{B/R}\longrightarrow\Omega^1_{B/A}\longrightarrow0
   $$
   是正合的（但第一个映射不一定是单射）。
3. 如果此外 $A\to B$ 是满射，且 $I=\ker(A\to B)$，则序列
   $$
   I\otimes_A B=I/I^2\xrightarrow{d}\Omega^1_{A/R}\otimes_A B\longrightarrow\Omega^1_{B/R}\longrightarrow\Omega^1_{B/A}=0
   $$
   是正合的。
4. 如果 $A=R[X_i\mid i\in I]$（暂时记作 $R[X_i]$）是以某个集合 $I$ 为指标的自由多项式代数，则
   $$
   \Phi:\bigoplus_{i\in I}A\cdot dX_i\longrightarrow\Omega^1_{A/R}
   $$
   是同构。

**推论 4.19**：如果 $A=R[X_i]/(f_j)$，则
$$
\Omega^1_{A/R}=\left(\bigoplus_iA\cdot dX_i\right)/(d(f_j))。
$$

*证明*：这是命题 4.18 的第 3、4 部分的直接结论。

*命题 4.18 的证明*：第 1 部分迅速由泛性质得到。第 2、3 部分使用 $\Omega^1$ 的定义，即命题 4.15 的证明中给出的表示。对于第 4 部分，我们首先注意到所考虑的映射 $\Phi$ 是满射。需要证明，对任意 $A=R[X_i]$ 中的 $f=f(X_i)$，元素 $df$ 都在 $\Phi$ 的像中。但是
$$
f=\sum_{\substack{\text{有限}\,(\boldsymbol n)\in\mathbb N^I}}r_{(\boldsymbol n)}\prod_{i\in I}X_i^{n_i},
$$
对其反复应用导数 $d$ 和 Leibniz 法则，可得
$$
df=\sum_{(\boldsymbol n)\in\mathbb N^I}r_{(\boldsymbol n)}d\left(\prod_{i\in I}X_i^{n_i}\right)
=\sum_{i\in I}n_iX_i^{n_i-1}\prod_{j\ne i}X_j^{n_j}\,dX_i。
$$
所以 $df$ 在 $\Phi$ 的像中。

为了证明单射，我们构造一个导数
$$
d:A\longrightarrow\bigoplus_{i\in I}A\cdot dX_i，
$$
把
$$
f\longmapsto\sum_{i\in I}\frac{\partial f}{\partial X_i}\cdot dX_i。
$$
检验这个映射确实是导数，基本上就是微积分 I 的内容。因此得到一个映射
$$
\Omega^1_{A/R}\longrightarrow\bigoplus_{i\in I}A\cdot dX_i，
$$
它是原映射 $\Phi$ 的一个分裂。故 $\Phi$ 是单射。$\square$
