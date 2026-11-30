---
title: "代数几何 I 21：正规化"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-21
category: mathematics/algebraic-geometry/scholze-ag1
order: 21
---

# 21. 正规化（2017-01-12）

回忆命题 20.12，并注意，如果 $A$ 是正规整环，那么 $\operatorname{Spec}A$ 也是正规的。

现在开始系统地把不可约概形变成一个规范的不可约正规概形。

**命题 21.1**：设 $X$ 是一个不可约概形，则存在正规不可约概形 $\widetilde X$ 与一个支配映射[^34]

$$
f:\widetilde X\longrightarrow X，
$$

它具有如下泛性质：对任意其他的正规不可约概形 $Y$ 与支配映射 $g:Y\to X$，都有 $g$ 经过 $f$ 分解。此外，态射 $f$ 是仿射的；对所有开仿射子集 $U=\operatorname{Spec}A\subseteq X$，有

$$
\widetilde U=f^{-1}(U)=\operatorname{Spec}\widetilde A，
$$

其中 $\widetilde A$ 是 $A_{\mathrm{red}}$ 在

$$
K=\operatorname{Frac}(A_{\mathrm{red}})
$$

中的整闭包。

注意，如果 $X$ 是约化的，则 $A$ 是整环，此时 $\widetilde A$ 就是 $A$ 在

$$
K=\operatorname{Frac}(A)
$$

中的整闭包。

*证明*：不妨假设 $X$ 是约化的。一般而言，存在闭约化子概形 $X_{\mathrm{red}}\subseteq X$，并且由正规化的泛性质，

$$
\widetilde{X_{\mathrm{red}}}=\widetilde X，
$$

因为所有正规概形都是约化的。因此不妨令 $X$ 是约化的，这意味着 $X$ 是整概形。令 $\eta\in X$ 为唯一泛点，并令

$$
K=k(\eta)。
$$

具体地，对所有 $U=\operatorname{Spec}A\subseteq X$，有 $K=\operatorname{Frac}(A)$。断言映射

$$
U\longmapsto\widetilde{\mathcal O}_X(U)=\widetilde A
$$

定义了一个拟凝聚的 $\mathcal O_X$-代数层。为此，需要注意对所有 $a\in A$，以下规范映射是同构：

$$
\widetilde A[a^{-1}]\longrightarrow\widetilde{A[a^{-1}]}。
$$

其思想是，一旦有了这一点，就能在 $\operatorname{Spec}A$ 的主开集上得到一个拟凝聚层，并由此在整个 $\operatorname{Spec}A$ 上得到拟凝聚层；当 $U=\operatorname{Spec}A$ 变化时，这些层再粘合为 $X$ 上的拟凝聚层。考虑如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] \arrow[d] & \widetilde A \arrow[r] \arrow[d] & \operatorname{Frac}(A) \arrow[d,equal] \\
A[a^{-1}] \arrow[r] & \widetilde{A[a^{-1}]} \arrow[r] & \operatorname{Frac}(A[a^{-1}])=\operatorname{Frac}(A)
\end{tikzcd}
```

由局部化的泛性质，得到一个诱导单射

$$
\widetilde A[a^{-1}]\hookrightarrow\widetilde{A[a^{-1}]}。
$$

另一方面，$\widetilde A$ 是正规环，所以由引理 20.14，$\widetilde A[a^{-1}]$ 是正规的；这说明

$$
\widetilde{A[a^{-1}]}\subseteq\widetilde A[a^{-1}]，
$$

从而

$$
\widetilde A[a^{-1}]=\widetilde{A[a^{-1}]}。
$$

定义

$$
\widetilde X=\operatorname{Spec}_{\mathcal O_X}\widetilde{\mathcal O}_X，
$$

则 $f:\widetilde X\to X$ 是仿射态射，并且由相对谱的性质得到所需的显式描述。

现在检验泛性质。设 $g:Y\to X$ 是支配映射，其中 $Y$ 正规且不可约；可以在 $Y$ 上局部构造唯一的分解。令 $Y=\operatorname{Spec}B$，且 $g$ 将 $Y$ 映到 $X$ 中的 $U=\operatorname{Spec}A$。令 $L=\operatorname{Frac}(B)$。由于 $g$ 支配，通过把整体截面映到唯一泛点处的茎，得到如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
A \arrow[r] \arrow[d] & B \arrow[d] \\
K \arrow[r] & L
\end{tikzcd}
```

注意 $B$ 在 $L$ 中整闭，因此 $\varphi:A\to B$ 唯一地延拓为

$$
\widetilde\varphi:\widetilde A\longrightarrow B。
$$

[^35]

于是得到唯一的映射 $\widetilde g$，使下图交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
Y=\operatorname{Spec}B \arrow[r,"\widetilde g"] \arrow[dr,"g"'] & \operatorname{Spec}\widetilde A=\widetilde U \arrow[d] \arrow[r] & \widetilde X \arrow[d,"f"] \\
& U=\operatorname{Spec}A \arrow[r] & X
\end{tikzcd}
```

这就是所需的泛性质。

**例 21.2**：令 $X=\operatorname{Spec}A$，其中

$$
A=k[x,y]/(y^2-x^3)
$$

是尖点三次曲线。分式域 $K=\operatorname{Frac}(A)$ 中有

$$
(y/x)^2=x。
$$

令 $t=y/x$，则 $t\in\widetilde A\subseteq K$，并且

$$
x=t^2，\qquad y=tx=t^3。
$$

因此 $\widetilde A\supseteq k[t]$；但 $k[t]$ 是正规的，所以 $\widetilde A=k[t]$。令

$$
\widetilde X=\operatorname{Spec}\widetilde A=\mathbb A_k^1\longrightarrow\operatorname{Spec}A=V(y^2-x^3)\subseteq\mathbb A_k^2
$$

由 $t\mapsto(t^2,t^3)$ 定义。几何上，这个映射把仿射直线 $\mathbb A_k^1$ 同胚地（但不是概形同构地）映到尖点三次曲线。

**例 21.3**：第二个最喜欢的例子是

$$
A=k[x,y]/(y^2-x^3-x^2)，
$$

这是结点三次曲线。同样，在 $K=\operatorname{Frac}(A)$ 中有

$$
(y/x)^2=x+1。
$$

令 $t=y/x\in\widetilde A\subseteq K$，则

$$
x=t^2-1，\qquad y=tx=t(t^2-1)，
$$

因此

$$
A\subsetneq k[t]\subseteq\widetilde A\subseteq K，
$$

从而再次得到 $\widetilde A=k[t]$。同样有映射 $\operatorname{Spec}\widetilde A\to\operatorname{Spec}A$，它在奇点之外是局部概形同构。注意，这个映射把 $t=-1$ 与 $t=1$ 识别起来；但在其他所有点上，都可以由

$$
t=\frac{t(t^2-1)}{t^2-1}=\frac yx
$$

恢复 $t$。

**备注 21.4**：注意在这些例子中，$\widetilde X$ 仍然是 $k$ 上的有限型概形，而这在任意维数中都成立。还要注意，$\widetilde X$ 没有奇点；遗憾的是，我们只能在低维情形保证这一点（见习题单 11 的问题 3(ii)）。[^36]

**定理 21.5**：假设 $A$ 是有限生成的 $k$-代数（其中 $k$ 是一个域，但也可以是 $\mathbb Z$ 这样的 Dedekind 环），并且 $A$ 是整环。则正规化 $\widetilde A$ 是有限生成的 $A$-模，特别地，$\widetilde A$ 是有限生成的 $k$-代数。

*证明*：这是交换代数中的一个困难但经典的定理。

**备注 21.6**：更一般地，如果 $A$ 是 excellent 环，结论仍然成立。不过大多数 Noether 环都是 excellent 的。要找到一个不是 excellent 的 Noether 环，需要非常努力。excellent 环是交换代数中微妙的一部分。例如，直到 2015–2016 年，才证明 excellent 环的完备化是（拟）excellent 的，而这已经超出本课程范围。

回忆，离散赋值环是满足 $\Gamma\cong\mathbb Z$ 的赋值环。

**命题 21.7**：给定一个离散赋值环 $A$，则 $A$ 是局部 Noether 整环，并且

$$
\dim\operatorname{Spec}A=1。
$$

*证明*：赋值环是局部环和整环；再回忆，$A$ 的理想对应于满足以下条件的子集 $S\subseteq\mathbb Z_{\geq0}$：若 $s\in S$ 且 $s\leq s'$，则 $s'\in S$。在这里，这些子集对应于 $\mathbb Z_{\geq0}\cup\{\infty\}$，其中 $\infty$ 对应空集。自然数 $n$ 对应于理想

$$
\{x\in A\mid v(x)\geq n\}。
$$

由于非负整数的下降链会稳定，这说明 $A$ 是 Noether 环。

取 $\pi\in A$，使 $v(\pi)=1$。则 $v(x)\geq n$ 等价于 $v(x)\geq v(\pi^n)$，又等价于 $\pi^n\mid x$。因此

$$
\{x\mid v(x)\geq n\}=(\pi^n)，
$$

所以所有理想都是主理想。如果 $n<\infty$，则 $(\pi^n)$ 的根理想是 $(\pi)$，因此 $A$ 的根理想只有 $(0)$ 与 $(\pi)$。此外，$(\pi)$ 确实是素理想：如果 $x,y\in A$ 且 $xy\in(\pi)$，则

$$
v(x)+v(y)=v(xy)\geq1，
$$

因此 $v(x)\geq1$ 或 $v(y)\geq1$，即 $x\in(\pi)$ 或 $y\in(\pi)$。

这说明

$$
\operatorname{Spec}A=\{(0),(\pi)\}，
$$

其中 $(0)=\eta$ 是泛点，$(\pi)=s$ 是唯一的闭点。

现在给出推广上一个命题的定理。

**定理 21.8**：设 $A$ 是维数为

$$
\dim\operatorname{Spec}A=1
$$

的局部 Noether 整环，则

$$
\operatorname{Spec}A=\{(0),\mathfrak m\}。
$$

此外，$A$ 正规，当且仅当 $\mathfrak m\subseteq A$ 是主理想，当且仅当 $A$ 是离散赋值环。

*证明*：由于 $A$ 是整环，零理想是 $\operatorname{Spec}A$ 的唯一泛点；由于 $A$ 是局部环，$\mathfrak m$ 是唯一闭点。若存在 $x$ 满足

$$
\mathfrak m\prec x\prec(0)，
$$

则与 $\dim\operatorname{Spec}A=1$ 矛盾，因此 $x=\mathfrak m$ 或 $(0)$。

**（$A$ 正规 $\Rightarrow\mathfrak m$ 是主理想）**　取 $0\ne a\in A$，且 $a\notin A^\times$。则

$$
V(a)=\{\mathfrak m\}\subseteq A，
$$

所以 $(a)$ 的根理想为 $\mathfrak m$，因而存在 $n$ 使

$$
\mathfrak m^n\subseteq(a)。
$$

取这样的最小 $n$，并令

$$
b\in\mathfrak m^{n-1}\setminus(a)。
$$

令

$$
x=a/b\in K=\operatorname{Frac}A。
$$

由于 $b\notin(a)$，有 $x^{-1}=b/a\notin A$。$A$ 正规，所以 $x^{-1}$ 不是整元；因此

$$
A[x^{-1}]
$$

不是有限生成的 $A$-模。否则它将由 $1,x^{-1},\ldots,x^{-m+1}$ 生成，并得到

$$
x^{-m}=a_{m-1}x^{-m+1}+\cdots+a_0，\qquad a_i\in A，
$$

这与 $x^{-1}$ 不是整元矛盾。

这说明

$$
x^{-1}\mathfrak m\not\subseteq\mathfrak m，
$$

否则会有

$$
A[x^{-1}]\hookrightarrow\operatorname{End}_A(\mathfrak m)，
$$

而右侧是有限生成的 $A$-模。然而对 $y\in\mathfrak m$，有

$$
x^{-1}y=\frac{by}{a}\in\frac{\mathfrak m^n}{(a)}\subseteq A，
$$

所以 $x^{-1}\mathfrak m\subseteq A$ 是一个 $A$-子模。由于它不包含于极大理想 $\mathfrak m$，必有

$$
x^{-1}\mathfrak m=A，
$$

从而 $\mathfrak m=Ax$。又因 $x\in\mathfrak m\subseteq A$，所以 $\mathfrak m=(x)$ 是主理想。

**（$\mathfrak m$ 是主理想 $\Rightarrow A$ 是离散赋值环）**　令 $\pi\in\mathfrak m$ 为 $\mathfrak m$ 的生成元。断言，对每个 $0\ne a\in A$，都有

$$
a=\pi^na_0，\qquad n\geq0，\quad a_0\in A^\times。
$$

同样，$(a)$ 的根理想为 $\mathfrak m=(\pi)$，所以存在 $n$ 使 $\pi^n\in(a)$。取最大的 $m\leq n$，使 $a\in(\pi^m)$。于是 $a=\pi^ma_0$，且 $a_0\in A\setminus(\pi)=A\setminus\mathfrak m=A^\times$。这证明了存在性。

对于唯一性，若

$$
\pi^na_0=\pi^mb_0，\qquad a_0,b_0\in A^\times，
$$

不妨设 $n\geq m$。由于 $A$ 是整环，

$$
\pi^{n-m}a_0=b_0\in A^\times，
$$

但当 $n>m$ 时左侧属于 $\mathfrak m$，矛盾。因此 $n=m$，且 $a_0=b_0$。

于是定义

$$
v:A\longrightarrow\mathbb Z_{\geq0}\cup\{\infty\}
$$

为

$$
0\ne a=\pi^na_0\longmapsto n，\qquad 0\longmapsto\infty。
$$

容易检查这是一个赋值，并将其延拓为

$$
v:K=\operatorname{Frac}(A)\longrightarrow\mathbb Z\cup\{\infty\}，
$$

其中

$$
0\ne x\pi^n=a\longmapsto n\in\mathbb Z，\qquad 0\longmapsto\infty。
$$

然后检查

$$
A=\{x\in K\mid v(x)\geq0\}。
$$

**（$A$ 是赋值环 $\Rightarrow A$ 正规）**　事实上，可以证明任意赋值环都是正规的。设

$$
v:K\longrightarrow\Gamma\cup\{\infty\},\qquad V=\{x\in K\mid v(x)\geq0\}
$$

是赋值环上的赋值。若 $x\in K$ 满足

$$
x^n+a_{n-1}x^{n-1}+\cdots+a_0=0，\qquad a_i\in V，
$$

但 $x\notin V$，则 $v(x)<0$，从而 $v(x^{-1})>0$ 且 $x^{-1}\in V$。将方程除以 $x^{n-1}$，得到

$$
x=-a_{n-1}-a_{n-2}x^{-1}-\cdots-a_0x^{1-n}，
$$

所以 $x\in V$，矛盾。因此 $V=A$ 是正规的。

**推论 21.9**：设 $C$ 是域 $k$ 上的曲线，则 $C$ 正规，当且仅当对每个非泛点 $x\in C$，

$$
\mathcal O_{C,x}
$$

是离散赋值环。

*证明*：取非泛点 $x\in C$。局部环 $\mathcal O_{C,x}$ 是一维的局部 Noether 整环，因此由定理 21.8，它正规当且仅当它是离散赋值环。反向蕴含是显然的，但要注意

$$
\mathcal O_{C,\eta}=k(\eta)
$$

是一个正规域。

[^34]: 记住，支配映射把泛点映到泛点。

[^35]: 如果 $x/y\in\widetilde A$，其中 $x,y\in A$ 且 $y\ne0$，则 $\varphi(x)/\varphi(y)$ 在 $B$ 上是整的，因此属于 $B$；定义

$$
\widetilde\varphi(x/y)=\varphi(x)/\varphi(y)。
$$

[^36]: 设 $k$ 是特征不等于 $2$ 的域。证明锥面

$$
X:=V(f)\subseteq\mathbb A_k^3，\qquad f=xy-z^2，
$$

是正规整概形，并且点 $(0,0,0)\in X(k)$ 不光滑。
