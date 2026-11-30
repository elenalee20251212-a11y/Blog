---
title: "代数几何 I 9：例子、历史与动机"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-09
category: mathematics/algebraic-geometry/scholze-ag1
order: 9
---

# 9. 例子、历史与动机（2016-11-17）

从历史上看，要找到一种代数几何的语言，同时研究定义在 $\mathbb F_p$ 上的对象与定义在 $\operatorname{Spec}\mathbb Q$ 上的对象，是非常困难的。

**定理 9.1（Weil 猜想）**：设 $X$ 是 $\mathbb Z$ 上的有限型概形（局部地说，即 $X=\operatorname{Spec}A$，其中 $A$ 是有限生成的 $\mathbb Z$-代数），则 $X(\mathbb C)$ 上的（解析）拓扑（即 $X$ 的复点所带的拓扑）对 $\mathbb F_p$-值点的数目 $X(\mathbb F_p)$ 有很强的影响。

这个结果主要由 Grothendieck 与 Emil Artin、Jean-Louis Verdier 合作证明，发表于 1965 年的一篇论文中。

**例 9.2**：固定某些 $a,b\in\mathbb Z$，使

$$
\Delta=4a^3+27b^3\ne0。
$$

考察方程

$$
y^2=x^3+ax+b，
$$

其解由环

$$
A=\mathbb Z\left[\frac1\Delta\right][x,y]/(y^2-x^3-ax-b)
$$

编码。

令 $X=\operatorname{Spec}A$，则 $X(\mathbb C)$ 是所有环同态 $A\to\mathbb C$ 组成的集合，即

$$
X(\mathbb C)=\{(x,y)\in\mathbb C^2\mid y^2=x^3+ax+b\}。
$$

事实上，$X(\mathbb C)$ 与 $S^1\times S^1\setminus\{*\}$ 同胚，其中 $*$ 是一个点。这看起来像一个复环面，而它的实点就是我们在 $\mathbb R^2$ 中熟悉的经典三次曲线。

现在希望通过添加一个无穷远点，将 $X$ 嵌入 $\overline X$（定义在 $\operatorname{Spec}\mathbb Z[1/\Delta]$ 上）。空间 $\overline X$ 将由两个仿射开子集 $X_1$ 与 $X_2$ 粘合而成。在这里，取

$$
U_1=D(y)=\operatorname{Spec}A[y^{-1}]\subseteq X_1，
$$

以及

$$
U_2=D(v)=\operatorname{Spec}B[v^{-1}]\subseteq\operatorname{Spec}B=X_2，
$$

其中 $B$ 就是把 $A$ 中的变量 $x,y$ 换成 $u,v$ 得到的环。这给出

$$
A[y^{-1}]=\mathbb Z\left[\frac1\Delta\right][x,y^{\pm1}]/(y^2-x^3-ax-b)，
$$

以及

$$
B[v^{-1}]=\mathbb Z\left[\frac1\Delta\right][u,v^{\pm1}]
/\left(\left(\frac1v\right)^2-\left(\frac uv\right)^3-a\frac uv-b\right)。
$$

现在定义同构

$$
\varphi:A[y^{-1}]\longrightarrow B[v^{-1}]，\qquad (x,y)\longmapsto\left(\frac uv,\frac1v\right)。
$$

沿 $U_1$ 与 $U_2$ 粘合 $X_1$ 与 $X_2$，就得到 $\operatorname{Spec}\mathbb Z[1/\Delta]$ 上的概形 $\overline X$。注意，$\overline X$ 在 $X$ 中的补集等于 $X_2$ 中 $U_2$ 的补集，即

$$
V(v)\subseteq X_2，
$$

它就是 $\operatorname{Spec}B/v$。在拓扑上，空间 $\operatorname{Spec}(B/v)$ 与 $\operatorname{Spec}\mathbb Z[1/\Delta]$ 同胚。对所有域 $k$，有

$$
\overline X(k)=X(k)\cup\{\infty\}。
$$

注意，$\infty$ 的坐标为 $(u,v)=(0,0)$，所以在 $(x,y)$ 坐标中有 $xy=0$ 且 $1/y=0$，因此 $y$ 的作用就像 $\infty$。事实是

$$
\overline X(\mathbb C)\cong S^1\times S^1，
$$

这一点可以在标准的黎曼曲面课程中学到。

对于一个概形 $X$，域 $k$ 上的对象 $X(k)$ 一般只是一个集合；但如果 $k$ 是拓扑域，则可以在 $X(k)$ 上赋予一个“由 $k$ 上的拓扑诱导”的拓扑。

**例 9.3**：令

$$
X(\mathbb C)=\{(x,y)\in\mathbb C^2\mid y^2-x^3-ax-b=0\}，
$$

可以自然地赋予 $X(\mathbb C)$ 以 $\mathbb C^2$ 的子空间拓扑。

**例 9.4**：将 $E:=\overline X$ 作为定义在

$$
\operatorname{Spec}\mathbb Z\left[\frac1\Delta\right]
$$

上的椭圆曲线。$\mathbb F_p$ 上的纤维是什么样的？我们的直观图像是，$|\mathbb F_p|$ 应该看起来像一个大的泛点，以及（可能有无限多个）闭点。在这里，有

$$
E(\mathbb F_p)=\{(x,y)\in\mathbb F_p^2\mid y^2-x^3-ax-b=0\}\cup\{\infty\}
$$

并且

$$
E(\mathbb F_p)
=\{(x,y)\mid x,y\in\{0,1,\ldots,p-1\},\ y^2-x^3-ax-b\equiv0\pmod p\}\cup\{\infty\}。
$$

$E(\mathbb F_p)$ 的大小是多少？启发式地看，$(x,y)$ 有 $p^2$ 种可能，而模 $p$ 的方程将可能性除以 $p$，所以有 $p^2/p=p$ 种。再加上 $\infty$，得到

$$
\#E(\mathbb F_p)=p+1。
$$

**定理 9.5（Hasse，约 1930 年）**：对所有 $p\nmid\Delta$，有

$$
\left|\#E(\mathbb F_p)-(p+1)\right|\leq2\sqrt p。
$$

**定理 9.6（Taylor 及合作者，2006 年）**：假设 $E$ 没有复乘法，[^16]则当 $p$ 变化时，

$$
\frac{\#E(\mathbb F_p)-(p+1)}{\sqrt p}
$$

关于区间 $[-2,2]$ 上的测度

$$
\frac1\pi\sqrt{4-x^2}\,dx
$$

是等分布的。

我们可以尝试显式计算一些 $\#E(\mathbb F_p)$，但关于这类椭圆曲线仍有许多未解决的猜想，例如 Birch–Swinnerton-Dyer 猜想。甚至费马大定理的证明也使用了其中的一些思想。在后一个例子中，解决方案来自研究形如

$$
y^2=x(x-a^n)(x+b^n)
$$

的椭圆曲线，其中 $(a,b,c)$ 是费马方程

$$
x^n+y^n=z^n
$$

的一个解。再看一个例子。

**例 9.7**：令

$$
A=\mathbb Z\left[\frac1\Delta\right][x,y]/(y^2-p(x))，
$$

其中 $p(x)$ 在 $\mathbb C$ 上没有重根，并令 $X=\operatorname{Spec}A$。于是

$$
X(\mathbb C)=\{(x,y)\in\mathbb C^2\mid y^2=p(x)\}，
$$

在添加一个无穷远点之后，它与亏格为 $g$ 的曲面同胚；这也称为超椭圆曲线。

**定理 9.8**：对于上面的 $X$，有

$$
\left|\#X(\mathbb F_p)-(p+1)\right|\leq2g\sqrt p，
$$

并且在某种意义下这个界是紧的。

Weil 的观察是，$2g$ 恰好是 $X(\mathbb C)$ 的第一上同调群

$$
H^1(X(\mathbb C),\mathbb Z)
$$

的秩（这也是我们从拓扑学中熟知的事实）；Weil 将其推广到了一个一般的（紧合且光滑的）$X$。这把 $X(\mathbb F_p)$ 与 $X(\mathbb C)$ 的第 $i$ 个上同调（层上同调！）联系起来。

[^16]: 即 $\operatorname{End}(E)=\mathbb Z$。
