---
title: "代数几何 II 12：Čech 上同调"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-12
category: mathematics/algebraic-geometry/scholze-ag2
order: 12
---

# 12. Čech 上同调

今天先从一个定理开始。

**定理 12.1**：设 $X=\operatorname{Spec}A$ 是仿射概形，$\mathcal M=\widetilde M$ 是拟凝聚层，则当 $i=0$ 时有 $H^i(X,\mathcal M)=M$，而对所有更高的 $i$，都有 $H^i(X,\mathcal M)=0$。

我们已经知道 $H^0(X,\mathcal M)=M$，因为这只是整体截面；又知道 $H^1(X,\mathcal M)=0$，因为我们有通过 $\mathcal M$-扭子以及某些扩张的同构类给出的替代定义。为了计算长正合列并证明定理 12.1，我们希望把 $\mathcal M$ 嵌入内射层。为了证明一般结果，需要能够计算 $H^i(X,F)$，而这将通过 Čech 上同调实现。

设 $X$ 是拓扑空间，$\mathcal U=\{U_i\subseteq X\mid i\in I\}$ 是一族开集，并且构成 $X$ 的覆盖。假设 $I$ 带有全序；通常 $I=\{1,2,\ldots,n\}$。令 $F$ 为 $X$ 上的阿贝尔群层。

**定义 12.2**：$F$ 关于 $\mathcal U$ 的 Čech 复形定义为
$$
C^\bullet(\mathcal U,F)=\prod_{i\in I}F(U_i)\longrightarrow\prod_{i_1<i_2}F(U_{i_1}\cap U_{i_2})\longrightarrow\cdots，
$$
其中微分就是限制映射的交错和，因此第一个微分是
$$
\prod_{i_1<i_2}\left(\operatorname{res}^{U_{i_1}}_{U_{i_1}\cap U_{i_2}}-\operatorname{res}^{U_{i_2}}_{U_{i_1}\cap U_{i_2}}\right)。
$$

注意，由层条件，第一个微分的核是 $F(X)$，因为它恰好由能够粘合为整体截面的局部截面组成，而这些局部截面的限制相互一致。

**定义 12.3**：定义 $F$ 关于 $\mathcal U$ 的 Čech 上同调为上述 Čech 复形的上同调：
$$
\check H^q(\mathcal U,F)=H^q(C^\bullet(\mathcal U,F))。
$$

我们的想法是使这个定义与所选覆盖 $\mathcal U$ 无关，因此考察所有覆盖族上的余极限
$$
\varinjlim_{\mathcal U}\check H^q(\mathcal U,F)，
$$
它有时（但并不总是）等于 $H^q(X,F)$。

**引理 12.4**：设 $X$ 是带有某个覆盖 $\mathcal U$ 的拓扑空间，$F$ 是 $X$ 上的阿贝尔群层。

1. 如果某个 $i\in I$ 满足 $U_i=X$，则
   $$
   \check H^q(\mathcal U,F)=\begin{cases}F(X),&q=0,\\0,&\text{otherwise}.
   \end{cases}
   $$
2. 对一般的 $\mathcal U$，有
   $$
   \check H^0(\mathcal U,F)=F(X)。
   $$
3. 如果 $F$ 是内射层，则
   $$
   \check H^q(\mathcal U,F)=\begin{cases}F(X),&q=0,\\0,&\text{otherwise},
   \end{cases}
   $$
   因而 $\check H^q(\mathcal U,F)=H^q(X,F)$。

*证明*：第 2 部分直接使用之前提到的层条件。对于第 1、3 部分，先令
$$
f_{i_1,\ldots,i_k}:U_{i_1}\cap\cdots\cap U_{i_k}\hookrightarrow X
$$
为开浸入，并声称在 $X$ 上存在阿贝尔群层的自然长正合列
$$
\cdots\longrightarrow\bigoplus_{i_1<i_2}(f_{i_1,i_2})_!\mathbb Z\longrightarrow\bigoplus_i(f_i)_!\mathbb Z\longrightarrow\mathbb Z\longrightarrow0。
\tag{12.5}
$$
第一个映射是两个自然映射 $(f_{i_1,i_2})_!\mathbb Z\to(f_{i_1})_!\mathbb Z$ 与 $(f_{i_1,i_2})_!\mathbb Z\to(f_{i_2})_!\mathbb Z$ 的差；$(f_i)_!$ 是 $\mathbb Z\to(f_i)_*\mathbb Z=\mathbb Z$ 的左伴随。

为了检验这个断言，需要在茎上检验正合性；这很容易，因为
$$
((f_i)_!\mathbb Z)_x=\begin{cases}\mathbb Z,&x\in U_i,\\0,&\text{otherwise}.
\end{cases}
$$
对每个 $x$，存在某个 $i$ 使 $x\in U_i$，因此可以把 $X$ 换成 $U_i$，把 $U_j$ 换成 $U_i\cap U_j$，从而不妨假设某个 $U_i=X$。

这又归约为如下断言：若某个 $U_{i_0}=X$，则复形 (12.5) 上的恒等映射同伦于零，即存在如下图：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
\cdots \arrow[r] & \bigoplus_{i_1<i_2}(f_{i_1,i_2})_!\mathbb Z \arrow[r] \arrow[d,"\operatorname{id}"'] \arrow[dl,"h^{-2}" description] & \bigoplus_i(f_i)_!\mathbb Z \arrow[r] \arrow[d,"\operatorname{id}"'] \arrow[dl,"h^{-1}" description] & \mathbb Z \arrow[r] \arrow[d,"\operatorname{id}"] \arrow[dl,"h^0" description] & 0 \\
\cdots \arrow[r] & \bigoplus_{i_1<i_2}(f_{i_1,i_2})_!\mathbb Z \arrow[r] & \bigoplus_i(f_i)_!\mathbb Z \arrow[r] & \mathbb Z \arrow[r] & 0
\end{tikzcd}
```
其同伦满足 $\operatorname{id}=d h^{i-1}+h^i d$。取 $h^0:\mathbb Z=(f_{i_0})_!\mathbb Z\to\bigoplus_i(f_i)_!\mathbb Z$ 为典范包含。对于更高的同伦，例如 $h^{-1}$，也取典范包含
$$
\bigoplus_i(f_i)_!\mathbb Z=\bigoplus_i(f_{i,i_0})_!\mathbb Z\longrightarrow\bigoplus_{i_1<i_2}(f_{i_1,i_2})_!\mathbb Z，
$$
当 $i<i_0$ 时取正号，当 $i_0<i$ 时取负号。这就给出两个断言。

为了证明第 1、3 部分，考虑 (12.5) 的复形 $C^\bullet$，以及从 $C^\bullet$ 到 $F$ 的阿贝尔群层同态复形：
$$
\operatorname{Hom}(C^\bullet,F)=0\longrightarrow F(X)\longrightarrow\prod_iF(U_i)\longrightarrow\prod_{i_1<i_2}F(U_{i_1}\cap U_{i_2})\longrightarrow\cdots。
\tag{12.6}
$$
这里使用识别
$$
\begin{aligned}
\operatorname{Hom}\left(\bigoplus_i(f_i)_!\mathbb Z,F\right)&\simeq\prod_i\operatorname{Hom}((f_i)_!\mathbb Z,F)\\
&\simeq\prod_i\operatorname{Hom}(\mathbb Z,(f_i)_*F)\\
&\simeq\prod_iF(U_i)。
\end{aligned}
$$
注意，$F(X)$ 右边的复形正是 $F$ 关于 $\mathcal U$ 的 Čech 复形。对于第 1 部分，复形 (12.5) 在阿贝尔群层同伦范畴中为零，因此复形 (12.6) 正合。对于第 3 部分，还使用函子 $\operatorname{Hom}(-,F)$ 正合来得到所需结论。$\square$

一般的 $F$ 怎么办？现在需要绕行到一些我们没有时间详细讲完的同调代数。取内射分解
$$
0\longrightarrow F\longrightarrow I^0\xrightarrow{d^0}I^1\longrightarrow\cdots。
$$
如果 $\mathcal U$ 是 $X$ 的覆盖，且 $I$ 带有全序，则得到如下双复形：
```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=small,column sep=large]
& 0 \arrow[d] & 0 \arrow[d] & 0 \arrow[d] \\
0 \arrow[r] & \prod_iF(U_i) \arrow[r] \arrow[d] & \prod_iI^0(U_i) \arrow[r] \arrow[d] & \prod_iI^1(U_i) \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & \prod_{i_1<i_2}F(U_{i_1}\cap U_{i_2}) \arrow[r] \arrow[d] & \prod_{i_1<i_2}I^0(U_{i_1}\cap U_{i_2}) \arrow[r] \arrow[d] & \prod_{i_1<i_2}I^1(U_{i_1}\cap U_{i_2}) \arrow[r] \arrow[d] & \cdots \\
& \vdots & \vdots & \vdots
\end{tikzcd}
```
（12.7）
第一行给出 $\prod_iH^*(U_i,F)$ 的层上同调，因为限制内射分解仍是内射分解；第二行类似地给出 $\prod_{i_1<i_2}H^*(U_{i_1}\cap U_{i_2},F)$。第一列给出 $\mathcal U$ 的 Čech 上同调，即 $\check H^*(\mathcal U,F)$；第二、第三列给出 $I^0$ 与 $I^1$ 的 Čech 上同调，可以用引理 12.4 计算。双复形就是这样自然产生的。

**定义 12.8**：阿贝尔范畴 $\mathcal A$ 中的双复形 $X^{\bullet,\bullet}$ 是如下交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}[row sep=large,column sep=large]
& \vdots & \vdots & \\
\cdots \arrow[r] & X^{p,q+1} \arrow[r,"d_h"] \arrow[u] & X^{p+1,q+1} \arrow[r] \arrow[u] & \cdots \\
\cdots \arrow[r] & X^{p,q} \arrow[r,"d_h"'] \arrow[u,"d_v"] & X^{p+1,q} \arrow[r] \arrow[u,"d_v"'] & \cdots \\
& \vdots \arrow[u] & \vdots \arrow[u] &
\end{tikzcd}
```
满足任意两个竖直映射或任意两个水平映射的复合为零，并且每个小方块反交换，即
$$
d_v\circ d_h=-d_h\circ d_v。
$$
对我们而言，除非 $p,q\geq0$，否则 $X^{p,q}=0$。称这种双复形为第一象限双复形。

**定义 12.9**：第一象限双复形 $X^{\bullet,\bullet}$ 的全复形定义为
$$
(\operatorname{Tot}X^{\bullet,\bullet})^i=\bigoplus_{p+q=i}X^{p,q}=\prod_{p+q=i}X^{p,q}，
$$
其微分是双复形中各微分的交错和。

**定理 12.10**：双复形 $X^{\bullet,\bullet}$ 的全复形 $\operatorname{Tot}X^{\bullet,\bullet}$ 带有一个滤过；由此得到两个谱序列：
$$
E_1^{p,q}=H^q(X^{\bullet,p})\Longrightarrow H^{p+q}(\operatorname{Tot}X^{\bullet,\bullet})，
$$
$$
{}'E_1^{p,q}=H^p(X^{q,\bullet})\Longrightarrow H^{p+q}(\operatorname{Tot}X^{\bullet,\bullet})。
$$

它们本质上分别先在水平方向或竖直方向取上同调（关于双复形的谱序列，见文献 [9] 第 5.6 节）。注意两个谱序列都收敛到全复形的上同调。

将这些谱序列应用于双复形 (12.7)，但去掉表示 $F$ 的 Čech 复形的那一列。首先在竖直方向取上同调，此时得到 $I^i(X)$ 的整体截面，并且高阶项均为零。由于没有更高微分和扩张问题，这蕴含全复形的上同调为
$$
H^q\bigl(0\longrightarrow I^0(X)\longrightarrow I^1(X)\longrightarrow\cdots\bigr)=H^q(X,F)。
$$

**推论 12.11**：有谱序列
$$
E_1^{p,q}=\prod_{\substack{J\subseteq I\\|J|=p+1}}H^q\left(\bigcap_{j\in J}U_j,F\right)\Longrightarrow H^{p+q}(X,F)。
$$

*证明*：取先在水平方向取上同调的谱序列，再与上面讨论的
$$
H^q(\operatorname{Tot}X^{\bullet,\bullet})\simeq H^q(X,F)
$$
比较。$\square$

注意，这一页的 $q=0$ 行正是 Čech 复形 $C^\bullet(\mathcal U,F)$。这导致下面的推论，它对本课程中所作的任何显式层上同调计算都很重要。

**推论 12.12**：假设对所有非空有限子集 $0\neq J\subseteq I$，都有
$$
H^q\left(\bigcap_{j\in J}U_j,F\right)=0\qquad(q>0)，
$$
则
$$
H^q(X,F)\simeq\check H^q(\mathcal U,F)。
$$

在定理 12.1 的证明之后我们将看到，如果所有 $U_i$ 都是仿射的且 $F$ 拟凝聚，那么可以使用 Čech 上同调；例如，对射影空间 $\mathbb P^n$ 可以使用标准覆盖。

*推论 12.12 的证明*：推论 12.11 的谱序列在 $E_1$ 页之后立即退化，因此 $E_2=E_\infty$，结论成立。$\square$

*定理 12.1 的证明*：令 $X=\operatorname{Spec}A$，$M=\widetilde M$ 是 $X$ 上的拟凝聚层。对 $q$ 作归纳，假设对所有仿射概形 $X$ 以及其上的拟凝聚层 $M$，都有
$$
H^i(X,M)=0\qquad(i=1,\ldots,q-1)。
$$
我们希望证明当前情形中 $H^q(X,M)=0$。取一个非零元素
$$
\alpha\in H^q(X,M)，
$$
并声称存在一个覆盖 $\mathcal U=\{U_i\}$，使得对所有 $U_i$，$\alpha|_{U_i}=0\in H^q(U_i,M)$。

为此，取 $M$ 的内射分解 $0\to M\to I^\bullet$。元素 $\alpha$ 来自
$$
\widetilde\alpha\in\ker\bigl(d^q:I^q(X)\to I^{q+1}(X)\bigr)，
$$
而作为层的复形，$I^\bullet$ 是正合的，所以 $\widetilde\alpha$ 局部地是 $d^{q-1}$ 的像，这就证明了断言。不妨取 $U_i=D(f_i)$（$i=1,\ldots,n$）。现在考察推论 12.11 的谱序列：
$$
E_1^{p,q}=\prod_{\substack{J\subseteq\{1,\ldots,n\}\\|J|=p+1}}H^q\left(D\left(\prod_{j\in J}f_j\right),M\right)\Longrightarrow H^{p+q}(X,M)。
$$
容易看到 $q'=0$ 的行又是 Čech 复形 $C^\bullet(\mathcal U,M)$；并且在该谱序列的 $q'=1$ 行到 $q'=q-1$ 行之间，按照归纳假设只有零。于是 $E_2$ 页的 $q=0$ 行是 $\check H^*(\mathcal U,M)$。直接观察可知，在 $E_2^{0,q}$ 位置有
$$
\prod_iH^q(U_i,M)。
$$
考虑谱序列的收敛，并注意这些 $E_2^{0,q}$ 项和 $E_2^{q,0}$ 项由于次数原因会保留到 $E_\infty$ 页，得到一个扩张问题
$$
0\longrightarrow\check H^q(X,M)\longrightarrow H^q(X,M)\longrightarrow\prod_iH^q(U_i,M)\longrightarrow0。
$$
由覆盖 $U_i$ 的构造，$\alpha$ 属于到 $\prod_iH^q(U_i,M)$ 的映射的核，因此 $\alpha$ 必须来自 $\check H^q(X,M)$。定理由下面的引理立即得到。

**引理 12.13**：设 $X=\operatorname{Spec}A$，$U_i=D(f_i)$ 是由仿射开集组成的覆盖，$M$ 是 $X$ 上的拟凝聚层。则对 $q>0$，
$$
\check H^q(\mathcal U,M)=0。
$$

*证明*：由于 $M=\widetilde M$，只需证明以下复形正合：
$$
0\longrightarrow M\longrightarrow\prod_iM[f_i^{-1}]\longrightarrow\prod_{i_1<i_2}M[(f_{i_1}f_{i_2})^{-1}]\longrightarrow\cdots，
$$
这就是 $M$ 的 Čech 复形。由于有限乘积
$$
A\longrightarrow\prod_iA[f_i^{-1}]
$$
是忠实平坦的，根据下降，只需对每个 $i$ 将整个复形张量 $-\otimes_AA[f_i^{-1}]$ 后检验正合性。换句话说，可以假设某个 $U_i=X$；但这时由引理 12.4 的第 1 部分，对 $q>0$ 总有 $\check H^q(\mathcal U,M)=0$。$\square$

最后给出一个代数几何上的推论。

**推论 12.14**：设 $X$ 是分离概形，$\mathcal U$ 是 $X$ 的仿射开覆盖，$M$ 是拟凝聚层。则对所有 $q\geq0$，
$$
H^q(X,M)=\check H^q(\mathcal U,M)。
$$

*证明*：由于 $X$ 分离，$X$ 中的仿射开集 $U,V$ 的交 $U\cap V$ 也是仿射的。因此覆盖中所有有限交都是仿射，于是推论 12.12 适用。$\square$
