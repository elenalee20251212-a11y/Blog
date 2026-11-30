---
title: "代数几何 I 18：赋值与赋值环"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-18
category: mathematics/algebraic-geometry/scholze-ag1
order: 18
---

# 18. 赋值与赋值环（2016-12-20）

我们希望看到下面的定理。

**定理 18.1**：规范映射

$$
\mathbb P_{\mathbb Z}^n\longrightarrow\operatorname{Spec}\mathbb Z
$$

是紧合的。

证明这个映射是有限型的很容易，手工证明它是分离的也不难；但证明它是泛闭的就很困难了。因此我们将使用下面两个定理来帮助证明。

**定理 18.2（分离性的赋值判别法）**：概形态射 $f:X\to S$ 是分离的，当且仅当 $f$ 是拟分离的，并且对任意带分式域 $K$ 的赋值环 $V$，如下图表至多存在一个提升（虚线箭头），使上面的图表交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,dashed] & S
\end{tikzcd}
```

**定理 18.3（紧合性的赋值判别法）**：概形态射 $f:X\to S$ 是紧合的，当且仅当 $f$ 是有限型的（这蕴含拟紧）且拟分离的，并且对任意带分式域 $K$ 的赋值环 $V$，如下图表恰好存在唯一一个提升，使上面的图表交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}K \arrow[r] \arrow[d] & X \arrow[d,"f"] \\
\operatorname{Spec}V \arrow[r] \arrow[ur,dashed] & S
\end{tikzcd}
```

**备注 18.4**：如果 $S$ 是 Noether 概形，且 $f$ 是有限型的（实际情形中经常如此），那么拟分离性是自动的，我们只需要检验特殊的赋值环（离散赋值环）。如果 $V$ 是赋值环，那么 $V$ 是 Noether 环，当且仅当 $V$ 是离散赋值环。

**例 18.5（直观）**：为简单起见设 $S=\operatorname{Spec}\mathbb Z$，则 $X$ 分离，当且仅当 $X$ 拟分离，并且对每个带分式域 $K$ 的赋值环 $V$，映射

$$
X(V)\longrightarrow X(K)
$$

是单射。将定理 18.3 翻译成这种语言，是一个小练习。

**例 18.6（非例）**：设 $X$ 是某个域 $k$ 上带双原点的仿射直线。取

$$
V=k[t]_{(t)}，\qquad K=k(t)，
$$

其中 $K$ 是 $V$ 的分式域。于是 $\operatorname{Spec}V$ 只有一个闭点与一个泛点，而 $\operatorname{Spec}K$ 只有一个泛点。我们可以把 $\operatorname{Spec}K$ 的泛点映到 $X$ 的泛点，然后有两个不同的提升：分别把 $\operatorname{Spec}V$ 的闭点送到两个“原点”中的任意一个。这种失败由点的不同专化捕捉。

到目前为止，我们还没有定义离散赋值环、赋值环，甚至还没有定义赋值。我们的基本直观应当是：域是概形上的点，而赋值环在某种意义上是概形上点的专化链（这个类比并不完全严谨）。

**备注 18.7（历史）**：在 Zariski、Krull 与 Nagata 的时代，赋值环在代数几何中很重要。然而 Grothendieck 不喜欢它们。事实上，EGA 没有以重要方式提及赋值环，据说 Grothendieck 还曾要求删去 Bourbaki 中关于赋值环的章节。最近赋值环又变得非常重要，例如在“$p$-进解析几何”中。此外，Nagata 紧化定理说明，有限型的分离态射可以分解为一个紧合态射与一个开浸入；该定理就是使用赋值环证明的。

**定义 18.8**：全序阿贝尔群是一个带全序 $\leq$ 的阿贝尔群 $\Gamma$，满足：若 $x\leq y$ 且 $x'\leq y'$，则

$$
x+x'\leq y+y'；
$$

并且 $x\leq y$ 与 $y\leq x$ 蕴含 $x=y$。

**例 18.9**：例子包括带通常序的 $\mathbb Z$ 与 $\mathbb R$，以及带字典序的 $\mathbb R\oplus\mathbb R$。我们将其写作

$$
\mathbb R\oplus\mathbb R\varepsilon，
$$

以表示 $\varepsilon$ 是某个无穷小量，即对所有 $r\in\mathbb R_{>0}$ 都有 $\varepsilon<r$。[^30]

**定义 18.10**：给定一个环 $R$，$R$ 上的一个赋值，是到某个全序阿贝尔群 $\Gamma$ 加上 $\{\infty\}$ 的映射

$$
v:R\longrightarrow\Gamma\cup\{\infty\}，
$$

满足：

1. $v(0)=\infty$ 且 $v(1)=0$；
2. $v(xy)=v(x)+v(y)$，约定 $\gamma+\infty=\infty+\gamma=\infty+\infty=\infty$；
3. $v(x+y)\geq\min(v(x),v(y))$。

如果 $\Gamma\cong\mathbb Z$，则称 $v$ 是离散赋值。

**例 18.11**：$\Gamma=\{0\}$ 的赋值与 $R$ 中的素理想一一对应。双射由

$$
v\longmapsto v^{-1}(\infty)
$$

给出。根据定义，$v^{-1}(\infty)\subseteq R$ 总是素理想。以此意义看，赋值推广了素理想。

**例 18.12**：若 $R=\mathbb Z$，则对于某个素数 $p$，可以取 $p$-进赋值 $v_p$。它定义为

$$
v_p(n)=r，\qquad\text{若 }n=p^rm,\ p\nmid m，
$$

并自然地令 $v_p(0)=\infty$。

**例 18.13**：对于 $R=k[T]$，可以取 $v=v_T$ 为 $T=0$ 处的消失阶。如果

$$
f=\sum_{i=0}^na_iT^i，
$$

则

$$
v_T(f)=\inf\{i\mid a_i\ne0\}\cup\{\infty\}。
$$

**例 18.14**：一个高秩赋值的例子（其中群 $\Gamma$ 不能嵌入 $\mathbb R$）是在环 $R=k[X,Y]$ 上取

$$
\Gamma=\mathbb Z\oplus\mathbb Z\varepsilon，
$$

并令 $v$ 为多项式在字典序下的消失赋值。也就是说，先考察多项式中出现的 $X$ 的最高次幂；如果 $X$ 不整除多项式，再考察 $Y$ 的最高次幂。因此

$$
v\left(\sum a_{ij}X^iY^j\right)=\inf\{i+\varepsilon j\mid a_{ij}\ne0\}。
$$

**定义 18.15**：赋值环是一个带分式域 $K$ 的整环 $V$，使得对所有 $x\in K^\times$，$x$ 与 $x^{-1}$ 中至少有一个属于 $V$。

上面的定义看起来完全没有动机，因为它乍看与赋值没有任何关系；下面的命题将弥补这一点。

**命题 18.16**：设 $V$ 是一个环，则 $V$ 是赋值环，当且仅当存在某个赋值

$$
v:V\longrightarrow\Gamma\cup\{\infty\}
$$

使得对所有 $x,y\in V$，都有

$$
v(x)\geq v(y)\Longleftrightarrow y\mid x\text{ 在 }V\text{ 中成立}。
$$

特别地，最后一个条件蕴含 $V$ 中满足 $v(x)=0$ 的所有 $x$ 都是单位。

*证明*：先假设存在这样的赋值 $v$，则 $V$ 是整环。这是因为 $v(x)=\infty$ 蕴含 $0\mid x$，即 $x=0$。因此

$$
\{0\}=v^{-1}(\infty)
$$

是素理想，从而 $V$ 是整环。

令 $K=\operatorname{Frac}(V)$，则存在唯一延拓赋值

$$
\widetilde v:K\longrightarrow\Gamma\cup\{\infty\}，
$$

其定义为

$$
\widetilde v(x/y)=v(x)-v(y)。
$$

注意 $y\ne0$，所以 $v(y)\ne\infty$，因而这个定义是良定义的。现在断言

$$
V=\{x\in K\mid\widetilde v(x)\geq0\}。
$$

为证明这一点，设 $x=y/z$，其中 $z\ne0$，则

$$
\widetilde v(x)\geq0\Longleftrightarrow v(y)\geq v(z)\Longleftrightarrow z\mid y\text{ 在 }V\text{ 中成立}\Longleftrightarrow x\in V，
$$

其中第二个等价来自 $v$ 的假设。对所有 $x\in K^\times$，有

$$
0=\widetilde v(1)=\widetilde v(x)+\widetilde v(x^{-1})，
$$

这意味着 $x$ 或 $x^{-1}$ 属于 $V$。

反过来，假设 $V$ 是赋值环。令

$$
\Gamma=K^\times/V^\times
$$

为一个阿贝尔群；对 $x,y\in K^\times$，令 $x',y'$ 为它们在 $\Gamma$ 中的像。定义全序

$$
x'\geq y'\Longleftrightarrow x/y\in V。
$$

需要证明这与代表元 $x,y$ 的选择无关；这是因为乘以 $V$ 中的单位不会改变这个条件。于是 $\Gamma$ 是一个全序阿贝尔群，因为对所有 $x',y'\in\Gamma$，$x/y$ 与 $y/x$ 中至少有一个属于 $V$，所以 $x'\geq y'$ 或 $y'\geq x'$。

定义

$$
\widetilde v:K\longrightarrow\Gamma\cup\{\infty\}
$$

为 $x\mapsto x$，并令 $0\mapsto\infty$。现在取

$$
V=\{x\in K\mid\widetilde v(x)\geq0\}，
$$

并令 $v:V\to\Gamma\cup\{\infty\}$ 为 $\widetilde v$ 在 $V\subseteq K$ 上的限制。这满足所需的全部性质。

**推论 18.17（上述证明的推论）**：环 $V$ 是赋值环，当且仅当存在域 $K$ 上的赋值

$$
\widetilde v:K\longrightarrow\Gamma\cup\{\infty\}
$$

使得

$$
V=\{x\in K\mid\widetilde v(x)\geq0\}。
$$

**定义 18.18**：离散赋值环是满足

$$
K^\times/V^\times\cong\mathbb Z
$$

的赋值环 $V$。

如果 $V$ 是离散赋值环，且 $\pi\in V$ 是一个一致化元，[^31]那么任意 $f\in V\setminus\{0\}$ 都可以写成

$$
f=\pi^ng，\qquad g\in V^\times，\quad n=v(f)。
$$

**引理 18.19**：设 $R$ 是一个环，$v:R\to\Gamma\cup\{\infty\}$ 是一个赋值，并且对所有 $x\in R$，都有 $v(x)\geq0$。则存在一个带分式域 $K$ 的赋值环 $V$、一个映射 $R\to V$ 与如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
R \arrow[r,"v"] \arrow[d] & \Gamma\cup\{\infty\} \\
V \arrow[r,"v_{\mathrm{can}}"'] & \Gamma_V\cup\{\infty\} \arrow[u,hook]
\end{tikzcd}
```

其中 $v_{\mathrm{can}}:V\to\Gamma_V\cup\{\infty\}$，且

$$
\Gamma_V=K^\times/V^\times
$$

是 $V$ 的规范赋值；右侧的包含映射是全序阿贝尔群之间的映射。

*证明*：令

$$
\mathfrak p=v^{-1}(\infty)\subseteq R。
$$

于是 $v$ 经过

$$
R\longrightarrow R/\mathfrak p\longrightarrow\Gamma\cup\{\infty\}。
$$

因此将 $R$ 替换为 $R/\mathfrak p$ 后，可以假设 $\mathfrak p=(0)$。特别地，$R$ 是整环，于是取分式域 $K=\operatorname{Frac}(R)$，并定义

$$
\widetilde v:K\longrightarrow\Gamma\cup\{\infty\},\qquad x/y\longmapsto v(x)-v(y)，
$$

就像前面做过的一样。由于已经检查过 $R$ 是整环，这个定义是有意义的。令

$$
V=\{x\in K\mid\widetilde v(x)\geq0\}，
$$

则因为对所有 $x\in R$ 都有 $v(x)\geq0$，映射 $R\to K$ 经过 $V$ 分解。现在令

$$
\Gamma_V=K^\times/V^\times，
$$

看到 $\widetilde v$ 诱导出一个单射 $\Gamma_V\hookrightarrow\Gamma$，于是得到交换图表。

再回到我们最喜欢的例子。

**例 18.20**：如果 $R=\mathbb Z$ 且 $v=v_p$，则

$$
V=\mathbb Z_{(p)}。
$$

如果 $R=k[T]$ 且 $v=v_T$，则

$$
V=k[T]_{(T)}。
$$

如果 $R=k[X,Y]$，则

$$
\Gamma_V=\mathbb Z\oplus\mathbb Z\varepsilon，
$$

而 $V$ 实际上很难写出来。

**引理 18.21**：设 $V$ 是一个赋值环，令 $v=v_{\mathrm{can}}:V\to\Gamma\cup\{\infty\}$ 为相应赋值，则：

1. $V$ 的理想与满足以下条件的子集 $S\subseteq\Gamma_{\geq0}$ 一一对应：如果 $\gamma\in S$ 且 $\gamma'\geq\gamma$，则 $\gamma'\in S$。对应关系为

   $$
   S\longmapsto v^{-1}(S\cup\{\infty\})；
   $$

2. $V$ 是局部环，其极大理想为

   $$
   v^{-1}(\Gamma_{>0}\cup\{\infty\})；
   $$

3. 对所有理想 $I,I'\subseteq V$，有 $I\subseteq I'$ 或 $I'\subseteq I$。

*证明*：对于第 1 部分，取 $V$ 的理想 $I$，令

$$
S=v(I)\setminus\{\infty\}\subseteq\Gamma。
$$

显然

$$
I\subseteq v^{-1}(S\cup\{\infty\})；
$$

断言这实际上是等式。设 $x\in V$、$y\in I$，且 $v(x)=v(y)$。由于 $y\mid x$，所以 $x\in I$。这证明了第 1 部分。

第 3 部分通过将 $I=v^{-1}(S\cup\{\infty\})$、$I'=v^{-1}(S'\cup\{\infty\})$ 代入第 1 部分得到。反设既有 $x\in S\setminus S'$，又有 $y\in S'\setminus S$。如果 $x\geq y$，则 $y\in S'$ 将推出 $x\in S'$；否则 $y\geq x$，而 $x\in S$ 将推出 $y\in S$，均矛盾。第 2 部分是显然的。

上面的命题给出了赋值环的几何理解。

**推论 18.22**：如果 $V$ 是赋值环，则 $\operatorname{Spec}V$ 是一个专化的全序链。

*证明*：这只是引理 18.21 的第 3 部分。

[^30]: 具体地说，这意味着 $x+x'\leq y+y'$ 当且仅当 $x<y$，或者 $x=y$ 且 $x'\leq y'$；也就是说，第一个分量起决定作用。

[^31]: 这意味着 $v(\pi)=1\in\mathbb Z\cong K^\times/V^\times$。
