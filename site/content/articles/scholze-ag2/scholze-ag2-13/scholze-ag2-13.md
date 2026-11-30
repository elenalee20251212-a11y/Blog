---
title: "代数几何 II 13：上同调中的有限性 I"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-13
category: mathematics/algebraic-geometry/scholze-ag2
order: 13
---

# 13. 上同调中的有限性 I

今天研究层上同调中的有限性结果，其中包括两个主要结果以及伴随它们的两个大型证明。上学期我们曾经陈述过（例如在黎曼–罗赫定理的表述中），如果域 $k$ 上的概形 $X$ 是射影的，且 $F$ 是 $X$ 上的相干层，那么 $\dim\Gamma(X,F)$ 有限。今天我们将证明这个定理的一个推广，而这需要使用层上同调。

**定理 13.1**：设 $A$ 是 Noether 环，$X$ 是 $A$ 上的射影概形，即存在某个 $n\geq1$ 以及闭浸入
$$
i:X\hookrightarrow\mathbb P^n_A。
$$
设 $F$ 是 $X$ 上的相干层，则对所有 $i\geq0$，上同调群 $H^i(X,F)$ 都是有限生成的 $A$-模。

证明将对 $i$ 作下降归纳，因此第一步需要证明大次数层上同调的消失。这有两种方法。

可以使用 Čech 上同调：取 $\mathbb P^n_A=\bigcup_{i=0}^nU_i$ 为标准仿射开覆盖，则
$$
X=\bigcup_{i=0}^n(U_i\cap X)，
$$
其中 $V_i:=U_i\cap X$ 都是 $X$ 的仿射开集。由于 $X$ 分离，可以用 Čech 复形计算上同调，它具体为
$$
C^\bullet(\{V_i\},F)=0\longrightarrow\bigoplus_{i=0}^nF(V_i)\longrightarrow\bigoplus_{i<j}F(V_i\cap V_j)\longrightarrow\cdots\longrightarrow F(V_0\cap\cdots\cap V_n)\longrightarrow0。
$$
因此
$$
H^i(X,F)\simeq\check H^i(\{V_i\},F)=0\qquad(i>n)。
$$

还有另一种方法，最初由 Grothendieck 在 $X$ 为 Noether 空间时提出，后来 Scheiderer 于 1994 年推广到所有谱空间。我们这里只陈述并证明 Noether 情形。

**定理 13.2**：如果 $X$ 是 Noether 谱空间，$F$ 是 $X$ 上的阿贝尔群层，则
$$
H^i(X,F)=0\qquad(i>\dim X)。
$$

*证明*：证明包含许多归约步骤。首先回忆习题 8.4(iii)：如果 $F_i$ 是谱空间 $X$ 上阿贝尔群层的滤直接系统，则对任意 $i\geq0$，
$$
\varinjlim_iH^i(X,F_i)\simeq H^i\left(X,\varinjlim_iF_i\right)。
$$

现在对 $\dim X=n$ 作归纳。首先注意可以假设 $X$ 不可约。否则，由于 $X$ Noether，它有有限多个不可约分支 $Z_1,\ldots,Z_m\subseteq X$。对 $m$ 作归纳，不妨设结论对 $Z_1=Z$ 成立，并令
$$
X'=Z_2\cup\cdots\cup Z_m。
$$
令 $U=X\setminus Z\subseteq X'$，并令 $i:Z\hookrightarrow X$、$j:U\hookrightarrow X$ 为典范浸入。对阿贝尔群层 $F$，有短正合列
$$
0\longrightarrow j_!j^*F\longrightarrow F\longrightarrow i_*i^*F\longrightarrow0。
$$
在上同调上得到正合列
$$
H^i(X,j_!j^*F)\longrightarrow H^i(X,F)\longrightarrow H^i(X,i_*i^*F)。
$$

我们将在习题 9.1 中证明：如果 $f:Y\to X$ 是概形的闭浸入，$F$ 是 $Y$ 上的阿贝尔群层，则典范映射
$$
H^n(X,f_*F)\longrightarrow H^n(Y,F)
$$
对所有 $n\geq0$ 都是同构。这意味着
$$
H^k(X,i_*i^*F)\simeq H^k(Z,i^*F)=0\qquad(k>\dim Z\leq\dim X)。
$$

现在令 $i':X'\hookrightarrow X$ 为闭浸入。由于 $U\subseteq X'$，有
$$
j_!j^*F=i'_*i'^*(j_!j^*F)，
$$
因为 $i'_*i'^*$ 在 $U$ 上保持茎、在其他地方为零，效果与 $j_!$ 相同。因此得到正合列
$$
0\longrightarrow i'_*i'^*j_!j^*F\longrightarrow i'_*i'^*F\longrightarrow i'_*i'^*i_*i^*F\longrightarrow0。
$$
最后一项可以识别为
$$
i'_*i'^*i_*i^*F=i_{Z\cap X'}{}_*(i_{Z\cap X'})^*F。
$$
在上同调上得到正合列
$$
H^{q-1}\bigl(X,i_{Z\cap X'}{}_*(i_{Z\cap X'})^*F\bigr)\longrightarrow H^q(X,j_!j^*F)\longrightarrow H^q(X',i'^*F)。
$$
第一个项在 $q-1>\dim(Z\cap X')$ 时为零，而 $\dim(Z\cap X')<\dim X$；最后一项由对 $m$ 的归纳在 $q>\dim X'\leq\dim X$ 时为零。因此当 $q>\dim X$ 时，$H^q(X,j_!j^*F)=0$，再由前面的正合列得到 $H^q(X,F)=0$。于是可以假设 $X$ 不可约。

如果 $\dim X=0$，则不可约的 $X$ 是一个点，此时结论也成立。我们还可以假设 $F$ 由一个单独的截面生成。为此，取 $s\in F(U)$，令 $j_U:U\hookrightarrow X$ 为开浸入，则得到
$$
\mathbb Z\longrightarrow j_{U*}F，
$$
其中 $\mathbb Z$ 是常值层；这等价于一个映射 $j_{U!}\mathbb Z\to F$。映射
$$
\bigoplus_{\mathcal B}j_{U!}\mathbb Z\longrightarrow F
$$
是满射，其中 $\mathcal B$ 是所有开集 $U\subseteq X$ 与所有 $s\in F(U)$ 所成的集合。对 $\mathcal B$ 中任意有限子集 $S$，令 $F_S$ 为只取那些 $s\in S$ 的直和因子后所得映射的像。于是 $F_S$ 以及 $S\subseteq\mathcal B$ 构成一个滤直接系统，且
$$
F\simeq\varinjlim_SF_S。
$$
由上同调与滤过余极限交换，可归约到 $F=F_S$ 的情形。

现在再对 $S$ 中元素的数目作归纳。若 $s\in S$，则有短正合列
$$
0\longrightarrow F_{S\setminus\{s\}}\longrightarrow F_S\longrightarrow F'\longrightarrow0，
$$
其中对于某个开浸入 $j_U:U\hookrightarrow X$，映射 $j_{U!}\mathbb Z\to F'$ 是满射，因为 $F'$ 由一个元素生成。在上同调上得到
$$
H^q(X,F_{S\setminus\{s\}})\longrightarrow H^q(X,F_S)\longrightarrow H^q(X,F')。
$$
第一个项由归纳假设消失，最后一项把问题归约到 $F$ 由一个元素生成的情形。

现在考察正合列
$$
0\longrightarrow G\longrightarrow j_!\mathbb Z\longrightarrow F\longrightarrow0，
$$
其中 $j:U\hookrightarrow X$ 是某个开浸入。对每个 $x\in X$，有单射
$$
G_x\hookrightarrow(j_!\mathbb Z)_x，
$$
而后一个茎在 $x\in U$ 时就是 $\mathbb Z$，在其他地方为零。由于 $X$ 不可约，任意 $x\in X$ 都是唯一泛点 $\eta$ 的一个专化点，因此有交换图
```tikz {embedFontCss=true}
\begin{tikzcd}
G_x \arrow[r,hook] \arrow[d,hook] & (j_!\mathbb Z)_x \arrow[d,hook] \\
G_\eta \arrow[r,hook] & (j_!\mathbb Z)_\eta
\end{tikzcd}
```
其中带钩箭头表示单射。取某个 $d\in\mathbb Z$，使
$$
G_\eta=d\mathbb Z\subseteq\mathbb Z。
$$
如果 $d=0$，则 $G=0$ 且 $F=j_!\mathbb Z$。如果 $d>0$，则得到短正合列
$$
0\longrightarrow G\longrightarrow j_!(d\mathbb Z)\simeq j_!\mathbb Z\longrightarrow F'\longrightarrow0，
$$
并且 $F'_\eta$ 恰好是 $G_\eta\to d\mathbb Z$ 的余核，也就是零。因此 $F'=i_*i^*F'$，其中 $Z\subseteq X$ 是某个真闭子集，因为 $F'$ 在 $X$ 的某个开集上为零。于是
$$
H^q(X,F')\simeq H^q(Z,i^*F')=0\qquad(q>\dim Z\leq\dim X-1)。
$$

因此有正合列
$$
H^{q-1}(X,F')\longrightarrow H^q(X,G)\longrightarrow H^q(X,j_!\mathbb Z)，
$$
当 $q>\dim X$ 时第一个项为零。如果 $q>\dim X$ 时 $H^q(X,j_!\mathbb Z)=0$，则对所有 $q>\dim X$ 有 $H^q(X,G)=0$。另一方面还有正合列
$$
H^q(X,j_!\mathbb Z)\longrightarrow H^q(X,F)\longrightarrow H^{q+1}(X,G)。
$$
所以，如果 $j_!\mathbb Z$ 的高于维数的上同调为零，则 $H^q(X,F)=0$（$q>\dim X$）。

剩下只需证明，当 $X$ 不可约且 $j:U\hookrightarrow X$ 为开浸入时，对 $q>\dim X$ 有
$$
H^q(X,j_!\mathbb Z)=0。
$$
考察短正合列
$$
0\longrightarrow j_!\mathbb Z\longrightarrow\mathbb Z\longrightarrow i_*\mathbb Z\longrightarrow0，
$$
其中 $i:Z=X\setminus U\hookrightarrow X$。在上同调上得到正合列
$$
H^{q-1}(Z,\mathbb Z)\longrightarrow H^q(X,j_!\mathbb Z)\longrightarrow H^q(X,\mathbb Z)。
$$
第一个项在 $q-1>\dim Z<\dim X$ 时由对 $X$ 维数的归纳为零；[^校注-13-长正合列]最后一项为零，因为 $\mathbb Z$ 在不可约的 $X$ 上是松层（如果在 $Z$ 上考察 $\mathbb Z$，由于 $Z$ 未必不可约，就不能进行同样的论证）。定理得证。$\square$

回到定理 13.1，沿用其记号。

*定理 13.1 的证明*：由于
$$
H^i(X,F)\simeq H^i(\mathbb P^n_A,i_*F)，
$$
不妨设 $X=\mathbb P^n_A$。我们已经知道 $H^q(\mathbb P^n_A,F)=0$（$q>n$），因此取某个 $q'>q$，假设结论对 $q'>q$ 成立，并对 $q$ 作下降归纳。对某个充分大的 $N$，层
$$
F\otimes \mathcal O(N)=:F(N)
$$
由整体截面生成，所以有满射
$$
\mathcal O_{\mathbb P^n_A}^{\oplus m}\twoheadrightarrow F(N)，
$$
等价于映射
$$
\mathcal O_{\mathbb P^n_A}(-N)^{\oplus m}\twoheadrightarrow F。
$$
于是有短正合列
$$
0\longrightarrow G\longrightarrow \mathcal O_{\mathbb P^n_A}(-N)^{\oplus m}\longrightarrow F\longrightarrow0，
$$
其中 $G$ 是相干层，因而在上同调上得到
$$
H^q(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A}(-N)^{\oplus m})\longrightarrow H^q(\mathbb P^n_A,F)\longrightarrow H^{q+1}(X,G)。
$$
最后一项由归纳假设是有限生成的 $A$-模；下面的命题利用同构
$$
H^q(\mathbb P^n_A,\mathcal O(-N)^{\oplus m})\simeq H^q(\mathbb P^n_A,\mathcal O(-N))^{\oplus m}
$$
显式计算第一项。于是第一项和最后一项都是有限生成的，从而中间项也是有限生成的。

**命题 13.3**：设 $d>0$，则
$$
H^i(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A}(-d))=\begin{cases}
0,&i\neq n\text{ 或 }d\leq n，\\
\bigl(x_0\cdots x_nA[x_0^{-1},\ldots,x_n^{-1}]\bigr)_{-d},&i=n\text{ 且 }d>n，
\end{cases}
$$
其中每个 $x_i$ 的次数为 $1$。特别地，这些都是有限生成的 $A$-模。

这个命题是习题 9.3；为了感受其内容，我们只证明 $n=1$ 的情形。

*证明*：使用 Čech 复形计算，因为 $\mathbb P^n_A$ 是紧合概形，特别是分离的。令 $n=1$，则
$$
\mathbb P^1_A=U_0\cup U_1，\qquad U_0=\operatorname{Spec}A[t]，\qquad U_1=\operatorname{Spec}A[t^{-1}]，
$$
其中可以把 $t$ 看成 $x_0/x_1$，把 $t^{-1}$ 看成 $x_1/x_0$。$\mathcal O(-d)$ 的局部截面为
$$
\Gamma(U_0,\mathcal O(-d))=A[t]t^{-d}\simeq A[t]，\qquad
\Gamma(U_1,\mathcal O(-d))=A[t^{-1}]t^d\simeq A[t^{-1}]，
$$
它们显然映射到
$$
\Gamma(U_0\cap U_1,\mathcal O(-d))\simeq A[t^{\pm1}]。
$$
不过在 Čech 复形中，从 $U_1$ 的局部截面到 $U_0\cap U_1$ 的映射是代数上显然的映射乘以 $t^{-d}$。因此 Čech 复形为
$$
C^\bullet(\{U_0,U_1\},\mathcal O(-d))=0\longrightarrow A[t]\oplus A[t^{-1}]\longrightarrow A[t^{\pm1}]\longrightarrow0，
$$
其中映射把 $(f_0,f_1)$ 送到 $f_0-t^{-d}f_1$。这个映射显然是单射，其像由有限和 $\sum a_nt^n$ 组成，其中当 $-d<n<0$ 时 $a_n=0$。因此整体截面为零（这也是我们已经知道的），并且第一上同调群为
$$
H^1(\mathbb P^1_A,\mathcal O(-d))=\bigoplus_{i=-d+1}^{-1}A\cdot t^i。
$$
$\square$

为了有趣起见，也可以计算非负 $d$ 时 $\mathcal O(d)$ 的上同调。

**命题 13.4**：设 $d\geq0$，则
$$
H^i(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A}(d))=\begin{cases}
A[x_0,\ldots,x_n]_d,&i=0，\\
0,&\text{其他情形}。
\end{cases}
$$

*证明*：$i=0$ 时这是已知的，因为上学期已经计算过。现在对 $n$ 和 $d$ 归纳，证明当 $d\geq0$ 且 $i>0$ 时 $H^i(\mathbb P^n_A,\mathcal O(d))=0$。当 $n=0$ 时，$\mathbb P^0_A=\operatorname{Spec}A$，由定理 12.1 得结论。

当 $n>0$ 时，考察显然的闭浸入
$$
i:\mathbb P^{n-1}_A\hookrightarrow\mathbb P^n_A。
$$
于是有短正合列
$$
0\longrightarrow \mathcal O(d-1)\longrightarrow \mathcal O(d)\longrightarrow i_*\mathcal O(d)\longrightarrow0，
$$
它由 $d=0$ 时的典范序列张量 $\mathcal O(d)$ 得到。在上同调上得到正合列
$$
H^i(\mathbb P^n_A,\mathcal O(d-1))\longrightarrow H^i(\mathbb P^n_A,\mathcal O(d))\longrightarrow H^i(\mathbb P^{n-1}_A,\mathcal O(d))。
$$
当 $d>0$ 时第一项由对 $d$ 的归纳为零，最后一项由对 $n$ 的归纳为零。因此只需计算
$$
H^i(\mathbb P^n_A,\mathcal O_{\mathbb P^n_A})=0\qquad(i>0)，
$$
这可以用显式的 Čech 复形计算完成。$\square$

[^校注-13-长正合列]: 校注：原文长正合列的首项误写为 $H^{1-q}(Z,\mathbb Z)$，已按连接同态的次数订正为 $H^{q-1}(Z,\mathbb Z)$。
