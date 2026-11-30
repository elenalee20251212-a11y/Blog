---
title: "代数几何 I 22：函数域"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-22
category: mathematics/algebraic-geometry/scholze-ag1
order: 22
---

# 22. 函数域（2017-01-17）

今天从 Dedekind 环的定义开始。

**定义 22.1**：如果 $A$ 是正规、Noether 的整环，并且

$$
\dim\operatorname{Spec}A=1，
$$

则称 $A$ 是一个 Dedekind 环。

注意，这意味着 $\operatorname{Spec}A$ 有一个泛点与一个闭点，并且对 $\operatorname{Spec}A$ 中除泛点外的所有 $x$，都有

$$
A_x
$$

是离散赋值环。

此外，如果 $C$ 是域 $k$ 上的正规曲线，则对所有 $U=\operatorname{Spec}A\subseteq C$，环 $A$ 都是 Dedekind 环。

**命题 22.2**：如果 $K$ 是 $\mathbb Q$ 的有限扩张，且 $\mathcal O_K$ 是 $K$ 中 $\mathbb Z$ 的整闭包，则 $\mathcal O_K$ 是 Dedekind 环。

*证明*：这是交换代数中的经典结果；而且我们实际上不会用到这个结果。

算术几何中有一个重要类比：数域情形（即 $K$ 为数域时的 $\operatorname{Spec}\mathcal O_K$）与函数域情形（即域上的曲线）之间存在类比。利用 Langlands 纲领等数论工具，可以从数域情形中提取信息并对函数域情形作出陈述，反过来也可以这样做。

**定义 22.3**：设 $X$ 是一个约化不可约概形，取 $X$ 的一个泛点 $\eta\in X$。$X$ 的函数域定义为

$$
K(X)=k(\eta)，
$$

即 $X$ 在 $\eta$ 处的剩余域。

**备注 22.4**：如果 $X$ 是整概形（即上述情形），则 $|X|$ 有唯一泛点，因此这是一个良好定义。理由是 $|X|$ 是 $T_0$ 的，所以泛点至多唯一；为了构造泛点，只需取一个非空仿射开集

$$
\varnothing\ne V=\operatorname{Spec}A\subseteq X，
$$

此时 $A$ 是整环，具有唯一泛点 $\eta_V$，并且它实际上提升为整个 $X$ 上的唯一泛点。唯一性说明这个构造与 $V$ 的选择无关。

这个评论还意味着，对任意这样的非空仿射开集 $V=\operatorname{Spec}A$，都有

$$
K(X)=\operatorname{Frac}(A)。
$$

**命题 22.5**：设 $X$ 是域 $k$ 上的有限型整概形，函数域为

$$
K=K(X)。
$$

则 $\dim(X)$ 等于 $K/k$ 的超越次数。特别地，对所有非空开集 $U\subseteq X$，有

$$
\dim U=\dim X，
$$

因为泛点 $\eta$ 存在于所有这些开集中。

**备注 22.6**：与其说是备注，不如说是回忆。给定任意域扩张 $k\subseteq K$，可以找到一个超越基 $\{x_i\mid i\in I\}\subseteq K$，使

$$
k[x_i\mid i\in I]\hookrightarrow K，
$$

并且

$$
k(x_i\mid i\in I)\hookrightarrow K
$$

是代数扩张。此外，$I$ 的基数与超越基的选择无关，于是定义

$$
\operatorname{trdeg}(K/k)=|I|。
$$

*命题 22.5 的证明*：令 $U$ 是 $X$ 的一个非空仿射开集，写作 $U=\operatorname{Spec}A$。由 Noether 规范化，取有限单射

$$
k[X_1,\ldots,X_n]\longrightarrow A。
$$

于是

$$
\dim\operatorname{Spec}A=n，
$$

并且

$$
k(X_1,\ldots,X_n)\longrightarrow\operatorname{Frac}A=K。
$$

所以 $K$ 在 $k$ 上的超越次数等于 $n=\dim\operatorname{Spec}A$。因此

$$
\begin{aligned}
\dim X
&=\sup_{\varnothing\ne U\subseteq X}\dim U\\
&=\sup_{\varnothing\ne U\subseteq X}\operatorname{trdeg}(K/k)\\
&=\operatorname{trdeg}(K/k)。
\end{aligned}
$$

反过来，有如下结果。

**命题 22.7**：给定有限生成的域扩张 $k\subseteq K$（即存在 $K$ 中的有限集，使 $K$ 作为域由 $k$ 与这个有限集生成，换言之，$K$ 是由这些元素添加到 $k$ 后所得环的分式域），则存在一个 $k$ 上的有限型整概形 $X$，使

$$
K(X)=K。
$$

*证明*：取生成元 $x_i\in K$，令 $A$ 为映射

$$
k[x_i\mid i\in I]\longrightarrow K
$$

的像。于是 $A$ 是有限生成的 $k$-代数、整环，并且 $\operatorname{Frac}A=K$，因此取 $X=\operatorname{Spec}A$。

再次讨论曲线，得到以下直接推论。

**推论 22.8**：域扩张 $K/k$ 是某条曲线的函数域，当且仅当 $K/k$ 有限生成且

$$
\operatorname{trdeg}(K/k)=1。
$$

我们希望通过函数域 $K(C)$ 描述曲线 $C$，把 $C$ 的几何约化为 $K(C)/k$ 的代数。

**命题 22.9**：设 $C$ 是域 $k$ 上的正规曲线，令

$$
K=K(C)。
$$

则有一个自然映射

$$
\nu:|C|\longrightarrow\operatorname{Spa}(K,k)，
$$

其中右侧是满足 $k\subseteq V\subseteq K$ 且 $\operatorname{Frac}(V)=K$ 的所有赋值环组成的集合（赋值谱），定义为

$$
x\longmapsto\mathcal O_{C,x}。
$$

*证明*：实际上没有什么需要证明的。

注意，如果 $x=\eta$，则

$$
\mathcal O_{C,\eta}=K。
$$

稍后将为 $\operatorname{Spa}(K,k)$ 赋予拓扑，并证明它的一些有趣性质；现在只需把点映到其中即可。

**例 22.10**：设 $k$ 是代数闭域，令

$$
C=\mathbb P_k^1\supseteq U_0=\mathbb A_k^1=\operatorname{Spec}k[t]。
$$

则

$$
K(C)=k(t)。
$$

这里的 $\nu$ 是什么？$|C|$ 由泛点 $\eta$、无穷远点 $\infty$ 以及

$$
\mathbb A_k^1(k)=k
$$

组成。具有这些性质的余域 $\operatorname{Spa}(K,k)$ 等价于满足 $v(k^\times)=0$ 的赋值

$$
v:K\longrightarrow\mathbb Z\cup\{\infty\}。
$$

映射 $\nu$ 把 $\eta$ 送到 $K$，把 $x\in k$ 送到离散赋值

$$
v_x:k(t)\longrightarrow\mathbb Z\cup\{\infty\}。
$$

对 $f\in k[t]$，将 $v_x(f)$ 定义为 $f$ 在 $t=x$ 处的零点阶（这里使用了 $k$ 上多项式可以分解为一次因子的事实）。自然映射 $\nu$ 把 $\infty$ 送到赋值

$$
v_\infty(f)=-\deg f。
$$

直观上，要在无穷远点计算 $f\in k[t]$，需要作代换 $u=1/t$，于是

$$
f(u)=u^{-n}+a_{n-1}u^{-n+1}+\cdots+a_0，
$$

它在 $u=0$ 处有 $n$ 阶极点，而 $u=0$ 对应于 $t=\infty$。因此

$$
v_\infty(f)=-n。
$$

**命题 22.11（乘积公式）**：设 $k$ 是代数闭域。对于

$$
X=\mathbb P_k^1
$$

上的任意 $0\ne f\in K(X)$，有

$$
\sum_{x\in X,\,x\ne\eta}v_x(f)=0。
$$

首先注意，这个和是有限的，因为除有限多个点外 $v_x(f)$ 都为零；这是因为 $f$ 只有有限多个零点。

为什么称它为乘积公式？这里明明只出现了求和？证明之后很快会在备注中解释。

*证明*：若 $f=g/h$，其中 $g,h\in k[t]$ 且 $g,h\ne0$，则对所有 $x\in X$ 有

$$
v_x(f)=v_x(g)-v_x(h)，
$$

所以只需证明 $f\in k[t]\subseteq K$ 的情形。写成

$$
f=c(t-x_1)^{n_1}\cdots(t-x_r)^{n_r}。
$$

于是下面的和有两类贡献：来自 $x\in k$ 的贡献，以及来自 $x=\infty$ 的贡献。因而

$$
\sum_{x\in X,\,x\ne\eta}v_x(f)=\sum_{i=1}^rn_i-\deg f=n-n=0。
$$

**定义 22.12**：环 $A$ 上的乘法半范数是一个映射

$$
|\cdot|:A\longrightarrow\mathbb R_{\geq0}
$$

满足

$$
|1|=1，\qquad |0|=0，\qquad |xy|=|x||y|，\qquad |x+y|\leq|x|+|y|。
$$

如果进一步 $|x|=0$ 蕴含 $x=0$，则称其为范数。如果满足更强的三角不等式

$$
|x+y|\leq\max(|x|,|y|)，
$$

则称半范数是非阿基米德的。

**备注 22.13**：给定环 $A$ 与离散赋值

$$
v:A\longrightarrow\Gamma\cup\{\infty\}，
$$

则有一个反转偏序的阿贝尔群映射

$$
\Gamma\longrightarrow\mathbb R_{>0}。
$$

例如，对某个 $c\in(0,1)$，取

$$
\mathbb Z\longrightarrow\mathbb R_{>0}，\qquad n\longmapsto c^n，
$$

则复合映射

$$
A\longrightarrow\Gamma\cup\{\infty\}\longrightarrow\mathbb R_{\geq0}
$$

是非阿基米德半范数。在我们的具体情形中，每个 $v_x$ 给出非阿基米德半范数

$$
k(t)\longrightarrow\mathbb R_{\geq0}，\qquad f\longmapsto e^{-v_x(f)}。
$$

这样，命题 22.11 变成

$$
\prod_{x\in X,\,x\ne\eta}|f|_x=1，
$$

对所有 $0\ne f\in K$ 成立。

数域与函数域之间还有一个类比，这来自 Ostrowski 定理。

**定理 22.14**：$\mathbb Q$ 上的范数在等价意义下由以下范数给出：

1. 平凡范数：$|0|=0$，并且对所有 $x\in\mathbb Q^\times$，$|x|=1$；
2. 实范数：

   $$
   |x|_{\mathbb R}=\begin{cases}x,&x\geq0，\\-x,&x<0；\end{cases}
   $$

3. $p$-进范数：给定素数 $p$，定义

   $$
   |x|_p=p^{-v_p(x)}，
   $$

   其中 $v_p(x)$ 是 $p$ 整除 $x$ 的次数。

同样有一个乘积公式，因此对所有 $0\ne x\in\mathbb Q$，有

$$
\prod_{p\text{ 素数}}|x|_p\cdot|x|_{\mathbb R}=1。
$$

这个公式的证明只需写成

$$
x=\pm\prod_p p^{v_p(x)}，
$$

于是

$$
\prod_p|x|_p\cdot|x|_{\mathbb R}
=\prod_p p^{-v_p(x)}\cdot\prod_p p^{v_p(x)}=1。
$$

好了，讨论得够多了，现在开始处理一些更重要的数学内容。

**命题 22.15**：曲线 $C$ 是分离的，当且仅当命题 22.9 中的 $\nu$ 是单射。曲线 $C$ 在 $k$ 上是紧合的，当且仅当 $\nu$ 是双射。

我们将在下一讲使用赋值判别法证明这个命题。它给出关于 $\mathbb P_k^1$ 的 Ostrowski 定理的一个类比。

**推论 22.16**：设 $k$ 是代数闭域，则满足 $v(k^\times)=0$ 的 $k(t)$ 上的赋值，在等价意义下由以下赋值给出：

1. 平凡赋值：$v(0)=\infty$，且对所有 $f\in k(t)$ 都有 $v(f)=0$；
2. 例 22.10 中描述的 $v_\infty$；
3. 对所有 $x\in k$，例 22.10 中描述的 $v_x$。

*证明*：曲线 $\mathbb P_k^1$ 是紧合的，因此由命题 22.15，$\operatorname{Spa}(k(t),k)$ 中的赋值空间由

$$
|\mathbb P_k^1|=\{\eta,\infty\}\cup k
$$

给出。更多讨论见例 22.10。
