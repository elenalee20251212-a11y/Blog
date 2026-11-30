---
title: "代数几何 I 1：仿射代数簇"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-01
category: mathematics/algebraic-geometry/scholze-ag1
order: 1
---

# 1. 仿射代数簇（2016-10-18）

代数几何研究多项式方程组的解集。代数与几何彼此扮演着某种对偶的角色。为了探究这一点，我们先回顾这些如今已经过时的数学对象——代数簇。

本讲固定一个代数闭域 $k$。

**定义 1.1**：若子集 $V\subseteq k^n$ 可以写成一组多项式的公共零点集，则称 $V$ 是一个仿射代数集。换言之，如果存在一个由 $n$ 元多项式组成的集合 $M\subseteq k[X_1,\ldots,X_n]$，使得

$$
V=V(M):=\left\{(x_1,\ldots,x_n)\in k^n\mathrel{\middle|}\forall f\in M:f(x_1,\ldots,x_n)=0\right\}。
$$

由 Hilbert 基定理，定义立刻得到以下两个简单结论。

**命题 1.2**：

1. 对任意子集 $M\subseteq k[X_1,\ldots,X_n]$，令 $\mathfrak a=\mathfrak a(M)=M k[X_1,\ldots,X_n]$ 为 $M$ 生成的理想，则

   $$
   V(M)=V(\mathfrak a)。
   $$

2. 对任意 $M\subseteq k[X_1,\ldots,X_n]$，存在有限子集 $\{f_1,\ldots,f_n\}\subseteq M$，使得

   $$
   V(f_1,\ldots,f_n)=V(M)。
   $$

*证明*：

1. 包含关系 $V(M)\supseteq V(\mathfrak a)$ 是显然的。由于 $M\subseteq\mathfrak a$，集合 $V(\mathfrak a)$ 的条件比集合 $V(M)$ 的条件更强。反过来，若 $f\in\mathfrak a$，可写成

   $$
   f=\sum_{i=1}^{m}f_i g_i，
   $$

   其中 $f_i\in M$，$g_i\in k[X_1,\ldots,X_n]$。于是对任意 $x=(x_1,\ldots,x_n)\in V(M)$，有

   $$
   f(x)=\sum_i f_i(x)g_i(x)=0，
   $$

   即 $f=0$。

2. Hilbert 基定理的一种表述说明，$k[X_1,\ldots,X_n]$ 是 Noether 环，因为 $k$ 是 Noether 环（它是一个域）。令 $M$ 是 $k[X_1,\ldots,X_n]$ 的任意子集，令 $\mathfrak a=\mathfrak a(M)$ 为它生成的理想。回忆一下，环 $R$ 是 Noether 环，是指每个理想都是有限生成的；等价地，每个非空理想集都有一个极大元。取 $f_1,\ldots,f_m\in M$ 为 $\mathfrak a$ 的一组生成元，则

   $$
   V(M)=V(\mathfrak a)=V(f_1,\ldots,f_n)
   $$

   由上面的第 1 部分得到。

现在考察一些仿射代数集的例子。

**例 1.3**：$k^n$ 的任意有限子集都是仿射代数集。[^1] 反过来，$k$ 的任意仿射代数集要么是有限集，要么就是整个 $k$。事实上，$k[x]$ 是主理想整环，并且每个 $f\in k[x]$ 都可以分解为

$$
f=\prod_{i=1}^{n}(x-\alpha_i)，
$$

因此

$$
V(f)=\{\alpha_1,\ldots,\alpha_n\}。
$$

**例 1.4**：当 $n=2$ 且 $k=\mathbb C$，取 $x,y$ 为坐标时，有一系列经典例子。请记住，我们实际上只是在考察纯粹的实解。读者可以手动画出这些解集，或者使用 Wolfram Alpha 等工具。

1. 方程 $x+y=0$ 给出一条经过原点、斜率为 $-1$ 的直线。
2. $\mathbb R^2$ 中的单位圆可以表示为 $x^2+y^2=1$。
3. 对于方程 $x^2+y^2=-1$，在 $\mathbb C^2$ 中当然有非空解集，但没有实解。
4. 考虑三次曲线时（曲线的次数现在指定义它的方程的次数），有诸如 $y^2=x^3-x$ 这样的非奇异椭圆曲线。
5. 椭圆曲线 $y^2=x^3-x^2$ 则完全不同，它在原点有一个称为结点的奇点。
6. 另一条具有奇点的椭圆曲线是 $y^2=x^3$，它在原点有一个尖点（在某种意义上甚至比结点更糟糕）。
7. 方程 $x^2=y^2$ 可以因式分解为 $(x+y)(x-y)=0$，因此这个多项式的解集是两条经过原点、斜率分别为 $-1$ 和 $1$ 的直线。两条直线的交点仍然被视为这条曲线的一个奇点。

现在进入我们整个讲次中本应预料到的内容：$k^n$ 上的 Zariski 拓扑。

**命题 1.5**：$k^n$ 上存在唯一的拓扑，使其闭子集恰好是仿射代数集。

*证明*：当然，我们可以直接令闭集恰好是仿射代数集，从而声称 $k^n$ 上有一个拓扑；但现在必须验证这些集合包含 $\varnothing$ 与整个 $k^n$，并且仿射代数集关于任意交与有限并封闭。

首先注意到 $V(\varnothing)=k^n$ 且 $V(1)=\varnothing$，所以这部分已经完成。

此外，直接展开上述对象的集合论定义，就得到等式

$$
\bigcap_{i\in I}V(M_i)=V\left(\bigcup_{i\in I}M_i\right)。
$$

最后必须证明仿射代数集关于有限并封闭；但由归纳法，只需考虑两个仿射代数集的并。显然有

$$
V(M_1)\cup V(M_2)\subseteq V(M_1\cdot M_2)，
$$

其中

$$
M_1\cdot M_2=\{f\cdot g\mid f\in M_1，g\in M_2\}。
$$

为了验证反向包含，取 $x\in V(M_1\cdot M_2)\setminus V(M_1)$。取 $f\in M_1$ 使 $f(x)\ne0$。于是对任意 $g\in M_2$，有 $fg\in M_1\cdot M_2$，从而

$$
0=(fg)(x)=f(x)g(x)。
$$

由于 $f(x)\ne0$，且我们处在一个域中（域必然是整环），所以对每个 $g\in M_2$ 都有 $g(x)=0$，即 $x\in V(M_2)$。

**定义 1.6**：记 $\mathbb A^n(k)$ 时，意指赋予 Zariski 拓扑的空间 $k^n$。称 $\mathbb A^n(k)$ 为 $n$ 维仿射空间。

给定 $\mathbb A^n(k)$ 的一个闭子集 $V$（因而是一个仿射代数子集），有 $V=V(\mathfrak a)$，其中 $\mathfrak a\in k[X_1,\ldots,X_n]$ 是某个理想。关于代数簇，我们现在想提出一个基本问题：

$$
\text{How tight is the relationship between }V\text{ and }\mathfrak a\text{?}
$$

这个问题的答案是：非常紧密。为了精确说明这一点，回忆交换代数中的一个定义。

**定义 1.7**：设 $\mathfrak a$ 是（交换的含幺）环 $R$ 中的一个理想。$\mathfrak a$ 的根定义为

$$
\operatorname{rad}(\mathfrak a)=\sqrt{\mathfrak a}:=\{x\in R\mid\exists m>0:x^m\in\mathfrak a\}。
$$

在考察 $\mathbb A^n(k)$ 时，有 $V(\mathfrak a)=V(\operatorname{rad}(\mathfrak a))$。由于 $\mathfrak a\subseteq\operatorname{rad}(\mathfrak a)$，包含关系 $V(\mathfrak a)\supseteq V(\operatorname{rad}(\mathfrak a))$ 是显然的。反过来，注意对 $\mathbb A^n(k)$ 中的每个 $x$，$f^m(x)=0$ 都蕴含 $f(x)=0$。

下面这个版本的 Hilbert 零点定理将在本讲结束前证明。

**定理 1.8（Hilbert 零点定理）**：映射

$$
\Phi:\left\{\text{ideals }\mathfrak a\subseteq k[X_1,\ldots,X_n]\text{ with }\mathfrak a=\operatorname{rad}(\mathfrak a)\right\}
\longrightarrow
\left\{\text{closed sets }V\subseteq\mathbb A^n(k)\right\}
$$

定义为 $\mathfrak a\mapsto V(\mathfrak a)$，它是一个双射，其逆映射 $\Phi^{-1}$ 定义为

$$
V\longmapsto\left\{f\in k[X_1,\ldots,X_n]\mid\forall x\in V:f(x)=0\right\}。
$$

在证明这个定理之前，先看一个简单的推论。它说明，对于任意真理想 $\mathfrak a\subseteq k[X_1,\ldots,X_n]$，总能找到非空的仿射代数集。

**推论 1.9**：设 $\mathfrak a\subsetneq k[X_1,\ldots,X_n]$ 是一个真理想，则存在 $x\in k^n$，使得对所有 $f\in\mathfrak a$ 都有 $f(x)=0$。

*证明*：由于 $\mathfrak a$ 是真理想，$1\notin\mathfrak a$，所以显然 $1\notin\operatorname{rad}(\mathfrak a)$；这也意味着 $\operatorname{rad}(\mathfrak a)$ 是 $k[X_1,\ldots,X_n]$ 的真理想。由 Hilbert 零点定理，这就意味着

$$
V(\mathfrak a)=V(\operatorname{rad}(\mathfrak a))\ne V(k[X_1,\ldots,X_n])=\varnothing，
$$

因此存在 $x\in k^n$，使 $x\in V(\mathfrak a)$。

这个推论的一个结果告诉我们，一组多项式必须具有什么样的性质。

给定有限个多项式 $f_1,\ldots,f_m\in k[X_1,\ldots,X_n]$，以下两种情况恰有一种发生：

1. 存在 $x\in k^n$，使 $f_1(x)=\cdots=f_m(x)=0$；
2. 存在 $g_1,\ldots,g_m\in k[X_1,\ldots,X_n]$，使

   $$
   f_1g_1+\cdots+f_mg_m=1。
   $$

第 2 种情况显然阻碍这组多项式拥有公共零点。

很快我们就会看到 Hilbert 零点定理的证明。在证明中，我们先提出一个断言，并假设这个断言成立来完成证明。然后再证明该断言；这需要一个小引理，我们现在先来证明它。

**引理 1.10**：设 $R$ 是一个非零的有限生成 $k$-代数，则总存在一个 $k$-代数映射 $R\to k$。

*证明*：我们从交换代数中知道，$R$ 有一个非零极大理想 $\mathfrak m$，所以将 $R$ 替换为 $R/\mathfrak m$（它同样是一个非零有限生成 $k$-代数）后，可以假设 $R$ 是一个域。由 Noether 规范化[^2]，存在某个 $m\geq0$ 以及一个有限单射

$$
k[X_1,\ldots,X_m]\hookrightarrow R。
$$

若 $m>0$，则元素 $X_1$ 的像在 $R$ 中变得可逆（别忘了 $R$ 是一个域），于是 $X_1^{-1}\in R$。由于 $R$ 是有限生成的 $k[X_1,\ldots,X_m]$-模，$R$ 在 $k[X_1,\ldots,X_m]$ 上整；因此，对于 $X_1,\ldots,X_m$，存在某些 $a_1,\ldots,a_n\in k[X_1,\ldots,X_m]$，使得

$$
\left(X_1^{-1}\right)^n+a_1\left(X_1^{-1}\right)^{n-1}+\cdots+a_n=0。
$$

将上式乘以 $X_1^n$，就得到 $X_1$ 与 $1$ 之间的一个代数关系，这与这些元素代数独立相矛盾。

[^2]: 回顾一下 Noether 规范化：给定一个域 $k$ 和一个有限生成的 $k$-代数 $A$，存在一个非负整数 $m$ 以及 $A$ 中的一组代数独立元素 $X_1,\ldots,X_m$，使得 $A$ 是多项式环 $k[X_1,\ldots,X_m]$ 上的有限生成模。这可以改述为我们在第一讲中所做的方式：存在一个有限的（即 $R$ 是有限生成的 $k[X_1,\ldots,X_m]$-模）单射 $k[X_1,\ldots,X_m]\hookrightarrow R$。

这意味着 $m=0$；又由于映射 $k\to R$ 是有限的，$R$ 是 $k$ 的有限域扩张。然而，回忆本讲开头的内容，$k$ 是代数闭域，所以不存在 $k$ 的非平凡有限域扩张。因此 $k\cong R$，从而得到一个 $k$-代数映射 $R\to k$。

注意，如果 $k$ 不是代数闭域，那么证明会在最后一步失败，我们只能得到 $R$ 是 $k$ 的某个有限域扩张。现在准备证明零点定理。

*Hilbert 零点定理的证明*：我们断言，对于所有理想 $\mathfrak a\in k[X_1,\ldots,X_n]$，并令 $V=V(\mathfrak a)$，以下公式成立：

$$
\operatorname{rad}(\mathfrak a)=\left\{f\in k[X_1,\ldots,X_n]\mid\forall x\in V(\mathfrak a):f(x)=0\right\}=\Phi^{-1}(V(\mathfrak a))。\tag{1.11}
$$

如果知道这一点，那么显然 $\Phi^{-1}\circ\Phi$ 是恒等映射，因为在我们的假设下 $\mathfrak a=\operatorname{rad}(\mathfrak a)$，而断言 1.11 说明 $\Phi^{-1}(V(\mathfrak a))=\operatorname{rad}(\mathfrak a)$：

$$
\Phi^{-1}\circ\Phi(V(\mathfrak a))=\Phi^{-1}(V(\mathfrak a))=\operatorname{rad}(\mathfrak a)=\mathfrak a。
$$

由 $\mathbb A^n(k)$ 中闭集的定义，以及对所有理想（而不仅仅是满足 $\mathfrak a=\operatorname{rad}(\mathfrak a)$ 的理想）都有 $V(\mathfrak a)=V(\operatorname{rad}(\mathfrak a))$，映射 $\Phi$ 也显然是满射。因此 $\Phi$ 既单射又满射，即为双射。

现在需要证明断言 1.11。为证明

$$
\operatorname{rad}(\mathfrak a)\subseteq\left\{f\in k[X_1,\ldots,X_n]\mid\forall x\in V(\mathfrak a):f(x)=0\right\}，
$$

取 $f\in\operatorname{rad}(\mathfrak a)$，并取 $x\in V:=V(\mathfrak a)$。由于 $f\in\operatorname{rad}(\mathfrak a)$，存在某个 $m>0$ 使 $f^m\in\mathfrak a$，于是

$$
0=f^m(x)=\bigl(f(x)\bigr)^m
$$

在域 $k$ 中成立，故结论得证。

反过来，设 $f\notin\operatorname{rad}(\mathfrak a)$；由逆否命题，我们需要找到 $x\in V$ 使 $f(x)\ne0$。令 $R$ 为以下商环：

$$
R=k[X_1,\ldots,X_n,Y]/\bigl(f(X_1,\ldots,X_n)Y-1,\mathfrak a\bigr)。
$$

换言之，我们为 $f(X_1,\ldots,X_n)$ 添上一个逆元，并将 $\mathfrak a$ 中的元素都置零。沿着这个思路，可以将 $R$ 重写为

$$
R=\left(k[X_1,\ldots,X_n]/\mathfrak a\right)\left[\overline f^{-1}\right]，
$$

其中 $\overline f$ 是 $f$ 在商环 $k[X_1,\ldots,X_n]/\mathfrak a$ 中的像。如果 $R=0$，就有 $1=0$；也就是说，在这个局部化环中存在某个 $m>0$，使得

$$
\overline f^{\,m}=\overline f^{\,m}\cdot1=\overline f^{\,m}\cdot0=0。
$$

这将意味着在 $k[X_1,\ldots,X_n]$ 中有 $f^m\in\mathfrak a$，即 $f\in\operatorname{rad}(\mathfrak a)$，矛盾。因此 $R$ 是一个非零环。

还要注意，如果存在一个 $k$-代数映射 $R\to k$，那么我们将得到 $x_1,\ldots,x_n,y\in k$，使

$$
f(x_1,\ldots,x_n)y=1，
$$

这意味着 $f(x_1,\ldots,x_n)\ne0$，但 $x=(x_1,\ldots,x_n)\in V(\mathfrak a)$。这些事实都是由 $R$ 的构造形式直接得到的。然而，由于 $R$ 是一个非零有限生成 $k$-代数，根据引理 1.10，确实存在一个 $k$-代数映射 $R\to k$。这就完成了 $\Phi$ 与 $\Phi^{-1}$ 互为逆映射的证明。

不过，我们可以构造出一个更漂亮的对应，而且稍后将在概形理论的语言中再次看到它。

**定义 1.12**：设 $V\subseteq\mathbb A^n(k)$ 是闭集。$V$ 上的函数代数定义为

$$
\mathcal O(V):=k[X_1,\ldots,X_n]/\left\{f\mid\forall x\in V:f(x)=0\right\}。
$$

回忆一下，若环 $R$ 中的 $x\in R$ 满足对某个 $m>0$ 有 $x^m=0$ 时必有 $x=0$，则称 $R$ 是约化的。注意，$\mathcal O(V)$ 总是约化的：如果 $f^m=0$ 在 $\mathcal O(V)$ 中成立，那么对所有 $x\in V$ 都有 $f^m(x)=0$；由于 $k$ 是一个域，这意味着对所有 $x\in V$ 都有 $f(x)=0$，所以 $f=0$ 在 $\mathcal O(V)$ 中成立。还要注意，$\mathcal O(V)$ 显然是有限生成的 $k$-代数。

**定义 1.13**：设 $V\subseteq\mathbb A^n(k)$ 与 $W\subseteq\mathbb A^m(k)$ 是仿射代数集。仿射代数集之间的映射，是指一个解集之间的集合映射 $f:V\to W$，并且存在一组多项式 $f_1,\ldots,f_m\in k[X_1,\ldots,X_n]$，使得对 $V$ 中的每个 $x=(x_1,\ldots,x_n)$，都有

$$
f(x)=f(x_1,\ldots,x_n)=\bigl(f_1(x_1,\ldots,x_n),\ldots,f_m(x_1,\ldots,x_n)\bigr)。
$$

这个态射的定义显然具有我们要求范畴中的态射所具有的性质（即复合、结合律与单位性质），因此对于每个代数闭域 $k$，我们得到一个范畴 $\operatorname{AffVar}(k)$（暂时采用作者的记号），其对象是所有 $n\geq0$ 的 $\mathbb A^n(k)$ 中的仿射代数子集。

**备注 1.14**：上面定义中的 $f_i$ 并不由 $f$ 唯一确定，因为它们只需在 $V$ 上满足某些性质，而 $V\subseteq\mathbb A^n(k)$ 的闭子集应当被看作 $\mathbb A^n(k)$ 中相当小的子集。然而，$f_i$ 在 $\mathcal O(V)$ 中的像是良定义的，因为 $\mathcal O(V)$ 的定义中的商环把在 $V$ 上取值相同的多项式等同起来。

还要注意，映射 $f:V\to W$ 确定了一个映射

$$
\widetilde f:k[Y_1,\ldots,Y_m]\longrightarrow\mathcal O(V)，
$$

它把 $Y_i$ 送到 $\overline{f_i}$，即 $f_i$ 在商代数 $\mathcal O(V)$ 中的像。注意，这个映射经过商环 $\mathcal O(W)$ 分解。换言之，有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
k[Y_1,\ldots,Y_m] \arrow[r, "\widetilde f"] \arrow[d] & \mathcal O(V) \\
\mathcal O(W) \arrow[ur, "f^*"'] &
\end{tikzcd}
```

拉回映射 $f^*$ 由 $g\mapsto g\circ f$ 给出，也就是前复合。

Hilbert 零点定理的一个推论是以下范畴等价。

**推论 1.15**：$\operatorname{AffVar}(k)$ 与约化有限生成 $k$-代数及其 $k$-代数同态组成的范畴之间存在范畴等价。这个等价由（逆变）函子 $F$ 给出，它把 $V$ 送到 $\mathcal O(V)$，把 $f:V\to W$ 送到

$$
f^*:\mathcal O(W)\longrightarrow\mathcal O(V)。
$$

*证明*：我们将证明这个范畴等价，方法是证明 $F$ 是全忠实的[^3]，并且本质满的[^5]。

*全忠实性*　设 $V\subseteq\mathbb A^n(k)$ 且 $W\subseteq\mathbb A^n(k)$，考虑映射

$$
F_{V,W}:\operatorname{Hom}(V,W)\longrightarrow\operatorname{Hom}(\mathcal O(V),\mathcal O(W))。
$$

为了检验这个映射是单射，取 $f,f':V\to W$，使 $f^*=(f')^*$。于是对所有 $g\in\mathcal O(W)$、$x\in V$，有

$$
g(f(x))=f^*g(x)=(f')^*g(x)=g(f'(x))。
$$

现在注意，取 $g=Y_i$，就得到

$$
f(x)=\bigl(Y_1(f(x)),\ldots,Y_m(f(x))\bigr)=f'(x)。
$$

为了证明 $F_{V,W}$ 是满射，取一个 $k$-代数同态 $G:\mathcal O(W)\to\mathcal O(V)$。只需说明所有 $Y_i$ 被送到什么元素，就可以确定它；也就是说，对所有 $Y_i\in\mathcal O(W)$，令 $Y_i\mapsto\overline{f_i}$。将这些 $\overline{f_i}$ 提升为 $f_i\in k[X_1,\ldots,X_n]$，得到一个映射

$$
(f_1,\ldots,f_m):k^n\longrightarrow k^m，
$$

将其限制为一个映射 $f:V\to W$。直接检查可得 $f^*=G$。取某个 $Y_i\in\mathcal O(W)$ 以及任意 $x=(x_1,\ldots,x_n)\in V$，则

$$
f^*Y_i(x)=Y_i\circ f(x)=Y_i\bigl(f_1(x),\ldots,f_m(x)\bigr)=\overline{f_i}(x)=G(Y_i)(x)。
$$

*本质满性*　设 $R$ 是一个约化有限生成 $k$-代数，则

$$
R\cong k[X_1,\ldots,X_n]/\mathfrak a，
$$

其中理想 $\mathfrak a$ 满足 $\mathfrak a=\operatorname{rad}(\mathfrak a)$；否则 $R$ 就不会是约化的。令

$$
V=V(\mathfrak a)\subseteq k^n，
$$

则由 Hilbert 零点定理，有

$$
\mathcal O(V)\cong R。
$$

[^1]: 见习题单 1 的问题 1(i)：设 $Z\subseteq\mathbb A^n(k)$ 是有限集。证明 $Z$ 在 $\mathbb A^n(k)$ 中是 Zariski 闭的。

[^3]: 函子 $F:\mathcal C\to\mathcal D$ 称为满的，如果它在态射类上诱导的映射总是满射。

[^4]: 这是对偶的概念：如果函子 $F:\mathcal C\to\mathcal D$ 在态射类上诱导的映射总是单射，就称 $F$ 是忠实的。

[^5]: 如果对每个 $Y\in\mathcal D$，都存在 $X\in\mathcal C$，使得 $F(X)\cong Y$（在 $\mathcal D$ 中），则称函子 $F:\mathcal C\to\mathcal D$ 是本质满的。
