---
title: "代数几何 I 25：一个例子与充足线丛"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-25
category: mathematics/algebraic-geometry/scholze-ag1
order: 25
---

# 25. 一个例子与充足线丛（2017-01-26）

**例 25.1**：令 $k=\mathbb{C}$，并令

$$
K=\operatorname{Frac}\bigl(\mathbb{C}[x,y]/(y^2-x^n+1)\bigr)，\qquad n\geq 2。
$$

我们可以如下构造 $C=\mathcal{C}(K)$。令

$$
A=\mathbb{C}[x,y]/(y^2-x^n+1)，
$$

则 $A$ 是一个克鲁尔维数为 $1$ 的诺特整环。事实上，$A$ 是正规环。为证明这一点，我们检查所有取值于 $\mathbb{C}$ 的点都是光滑的。非光滑点满足

$$
f(x,y)=0，\qquad \frac{\partial f}{\partial x}(x,y)=-nx^{n-1}=0，\qquad \frac{\partial f}{\partial y}(x,y)=2y=0，
$$

其中 $f(x,y)=y^2-x^n+1$；但我们很容易检查出不存在这样的 $x,y\in\mathbb{C}$。这个 $\operatorname{Spec}A\lhook\joinrel\longrightarrow\mathbb{A}^2_{\mathbb{C}}$ 是一个开浸入。现在我们尝试将 $\operatorname{Spec}A$ 紧化。首先，我们可以尝试在 $\mathbb{P}^2_{\mathbb{C}}$ 内进行紧化：考察 $\operatorname{Spec}A\subseteq\mathbb{A}^2_{\mathbb{C}}\subseteq\mathbb{P}^2_{\mathbb{C}}$ 的概形意义下的像，而这恰好是

$$
C'=V\bigl(Y^2Z^{n-2}-X^n+Z^n\bigr)\subseteq\mathbb{P}^2_{\mathbb{C}}。
$$

于是

$$
\operatorname{Spec}A=C'\cap\mathbb{A}^2_{\mathbb{C}}=C'\cap U_Z\subseteq C'\subseteq\mathbb{P}^2_{\mathbb{C}}，
$$

其中 $\mathbb{P}^2_{\mathbb{C}}$ 和 $C'$ 都是 $\operatorname{Spec}\mathbb{C}$ 上的紧合概形。$C'\setminus\operatorname{Spec}A$ 是什么呢？

$$
C'(\mathbb{C})=\bigl\{(X:Y:Z)\in\mathbb{C}^3\setminus\{(0,0,0)\}\mid Y^2Z^{n-2}-X^n+Z^n=0\bigr\}/\mathbb{C}^{\times}，
$$

于是要么 $Z\neq 0$，要么 $Z=0$；后一种情形会推出 $X=0$ 且（在伸缩意义下）$Y=1$。因此

$$
(C'\setminus\operatorname{Spec}A)(\mathbb{C})=\{(0:1:0)\}。
$$

这个额外的点属于 $U_Y$，所以

$$
C'\cap U_Y=\operatorname{Spec}\mathbb{C}[x',z']/\bigl((z')^{n-2}-(x')^n+(z')^n\bigr)。
$$

如果 $C'$ 是正规的，那么 $C'$ 就是一个紧合正规概形，并且 $K(C')=K$，因而必有 $C=C'$。然而，一般而言 $C'$ 在我们添加的这个额外点 $(0:1:0)$ 处并不正规。因此，我们需要计算

$$
B=\mathbb{C}[x',z']/\bigl((z')^{n-2}-(x')^n+(z')^n\bigr)
$$

的规范化。现在就来计算它。若 $n=2m+2$ 为偶数，则有

$$
\left(\frac{(x')^{m+1}}{(z')^m}\right)^2=(z')^2+1。
$$

令

$$
u=x'\left(\frac{x'}{z'}\right)^m，\qquad v=\frac{z'}{x'}。
$$

于是

$$
u=x'(v^{-1})^m，
$$

这意味着

$$
x'=uv^m，\qquad z'=vx'=uv^{m+1}。
$$

现在 $B$ 的定义方程变为

$$
(uv^{m+1})^{2m}-(uv^m)^{2m+2}+(uv^{m+1})^{2m+2}=0。
$$

这仍然不是正规的，所以我们约去一些 $u$ 与 $v$ 因子，得到方程

$$
g(u,v)=1-u^2+u^2v^{2m+2}=0。
$$

这给出了一个正规曲线；同样，我们可以通过检查

$$
g(u,v)=0，\qquad \frac{\partial g}{\partial u}=0，\qquad \frac{\partial g}{\partial v}=0
$$

来验证这一点。因此

$$
C=\operatorname{Spec}A\cup\operatorname{Spec}\widetilde{B}，
$$

其中 $\widetilde{B}$ 是我们刚刚计算出的 $B$ 的规范化。有趣的是，

$$
C\setminus\operatorname{Spec}A=V_{\operatorname{Spec}\widetilde{B}}(v)=\operatorname{Spec}\mathbb{C}[u,v]/(v,1-u^2+u^2v^{2m+2})=\operatorname{Spec}\mathbb{C}\sqcup\operatorname{Spec}\mathbb{C}。
$$

因此，这个紧化有两个点，分别对应于 $u=1$ 和 $u=-1$；我们将它们记作 $\infty_1$ 和 $\infty_2$。当我们画出它的实值点时，会得到 $y$ 轴两侧的两条对称曲线，其中 $\infty_1$ 位于右上角，而 $\infty_2$ 位于右下角。如果 $m$ 为奇数，则 $\infty_1$ 位于左上角；否则 $\infty_2$ 位于左上角。反过来，如果 $m$ 为奇数，则 $\infty_2$ 位于左下角；否则 $\infty_1$ 位于右下角。因此，$m$ 的奇偶性会改变我们的自然紧化如何将原曲线的开放端连接起来。

当 $n=2m+1$ 为奇数时，只有一个无穷远点；这在超椭圆情形中已经讨论过。$n$ 为偶数和 $n$ 为奇数的两种情形都称为超椭圆情形，尽管它们的紧化不同。

回忆定理 10.7 及其在推论 12.10 中的推广；我们已经在习题单中多次使用了这个结果。这使我们想到，也许可以通过概形上的线丛类型来刻画射影空间中的闭嵌入（也就是某个概形是否为射影的）。

**定义 25.2**：令 $X$ 是域 $k$ 上的有限型概形。若存在某个 $n\geq 0$，使得 $X$ 到 $\mathbb{P}^n_k$ 中存在一个局部闭浸入，则称 $X$ 是拟射影的。

**命题 25.3**：令 $X$ 是域 $k$ 上的有限型概形，则射影概形是紧合的和拟射影的，紧合概形是分离的，拟射影概形是分离的，仿射概形是拟射影的。此外，$X$ 是射影的，当且仅当 $X$ 是紧合且拟射影的。

一般来说，这些蕴含关系都不能反向成立。

*证明*：我们已经见过，射影概形是紧合的、紧合概形是分离的，而射影概形是拟射影的也是显然的。现在设 $X$ 是拟射影的，于是有一个映射 $X\to\mathbb{P}^n_k$，它是局部闭浸入。由于 $\mathbb{P}^n_k$ 是紧合的，因而是分离的，并且映射 $X\to\mathbb{P}^n_k$ 是分离的，所以由复合可知映射 $X\to\operatorname{Spec}k$ 是分离的。若 $X$ 是仿射的，则 $X=\operatorname{Spec}A$，并且有满射

$$
k[X_1,\ldots,X_n]\twoheadrightarrow A，
$$

因此 $X$ 是 $\mathbb{A}^n_k\subseteq\mathbb{P}^n_k$ 的一个闭子概形，所以 $X\lhook\joinrel\longrightarrow\mathbb{P}^n_k$ 是一个局部闭浸入。

现在证明最后一个断言。令 $X$ 是紧合且拟射影的，则

$$
f:X\lhook\joinrel\longrightarrow\mathbb{P}^n_k
$$

是一个局部闭浸入。我们断言 $f$ 是闭浸入。[^41] 为了看出这一点，我们只需证明 $f(X)$ 作为拓扑空间是 $\mathbb{P}^n_k$ 中的闭集。我们将证明像 $f(X)$ 对特化稳定。取 $\mathbb{P}^n_k$ 中的 $y\leadsto x$，其中 $x\in f(X)$。我们考虑如下图表：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large, row sep=large]
\operatorname{Spec}k(x) \arrow[r, "x"] \arrow[d] & \mathbb{P}^n_k \arrow[d] \\
\operatorname{Spec}V \arrow[ur, dashed, "g"] \arrow[r] & \operatorname{Spec}k
\end{tikzcd}
```

其中，映射 $x$ 表示点 $x$ 的包含，而映射 $g$ 表示 $y$ 是 $\mathbb{P}^n_k$ 中 $x$ 的一个特化。由于 $\mathbb{P}^n_k$ 在 $\operatorname{Spec}k$ 上紧合，我们得到了这个提升。现在考虑如下图表：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large, row sep=large]
\operatorname{Spec}k(x) \arrow[r, "x"] \arrow[d] & X \arrow[r, "f"] \arrow[d] & \mathbb{P}^n_k \arrow[dl] \\
\operatorname{Spec}V \arrow[ur, dashed, "h"] \arrow[r] & \operatorname{Spec}k &
\end{tikzcd}
```

由于已假设 $X$ 在 $k$ 上紧合，其结构映射 $X\to\operatorname{Spec}k$ 满足紧合性的赋值判别法，从而得到唯一的提升 $h$。[^校注-25-紧合性]由于前一个图表中的 $g$ 是唯一的映射，所以 $g=f\circ h$，因而 $y\in X$。

[^41]: 下面的论证很容易推广：若 $f:X\to Y$ 是一个局部闭浸入，其中 $X$ 是紧合的且 $Y$ 是分离的，那么 $f$ 是闭浸入。

**定义 25.4**：令 $X$ 是一个概形，$L$ 是 $X$ 上的线丛。称 $L$ 是充足的，如果 $X$ 是拟紧的，并且对每个 $x\in X$，都存在 $m\geq 1$ 以及 $s\in\Gamma(X,L^{\otimes m})$，使得

$$
D(s)=X\setminus V(s)
$$

是仿射的且 $x\in D(s)$。

换言之，$L$ 是充足的，当且仅当存在某个 $m>0$ 以及 $s_1,\ldots,s_n\in\Gamma(X,L^{\otimes m})$，使得所有 $D(s_i)$ 都是仿射的，并且这些 $D(s_i)$ 覆盖 $X$。我们提醒读者区分 $D(s)$ 与 $D(f)$：前者中的 $s$ 是 $X$ 上线丛的截面，而当 $X=\operatorname{Spec}A$ 时，后者中的 $f\in A$。

显然，第二种表述蕴含定义，因为有限个拟紧开集的并是拟紧的。反过来，由拟紧性，我们可以找到整数 $m_1,\ldots,m_n$ 以及截面

$$
s_1,\ldots,s_n\in\Gamma(X,L^{\otimes m_i})
$$

使得所有 $D(s_i)$ 都是仿射的，并且这些 $D(s_i)$ 覆盖 $X$。令

$$
m=m_1\cdots m_n，\qquad s_i'=s_i^{m/m_i}，
$$

则所有 $s_i'\in\Gamma(X,L^{\otimes m})$。此外，对所有 $i=1,\ldots,n$ 都有 $D(s_i')=D(s_i)$，所以所有 $D(s_i')$ 都是仿射的，且它们的并为 $X$。

**例 25.5（最重要的例子）**：$\mathbb{P}^n_k$ 上的线丛 $\mathcal{O}(1)$ 是充足的。事实上，$\mathcal{O}(1)$ 自带典范截面

$$
X_0,\ldots,X_n\in\Gamma(\mathbb{P}^n_k,\mathcal{O}(1))，
$$

并且

$$
U_i=D(X_i)\cong\mathbb{A}^n_k，
$$

其中 $U_i$ 是 $\mathbb{P}^n_k$ 的标准开子集。注意，这意味着对每个 $m>1$，$\mathcal{O}(m)$ 都是充足的（见即将出现的备注 26.1）；但当 $m<0$ 时，$\mathcal{O}(m)$ 并不充足，因为即使取高次张量幂，这些层也没有整体截面。

我们还将看到，仿射概形上的所有线丛也都是充足的（见即将出现的引理 26.2）。

**备注 25.6**：在仿射概形 $\operatorname{Spec}A$ 上，$D(a)$（其中 $a\in A$）给出仿射开集的一个基。类似地，我们将看到，在带有充足线丛 $L$ 的概形 $X$ 上，$D(s)$（其中 $s\in\Gamma(X,L^{\otimes m})$，而 $m$ 可变）给出 $X$ 的仿射开集的一个基。

我们想证明的定理如下：

**定理 25.7**：令 $X$ 是域 $k$ 上的有限型概形，则 $X$ 是拟射影的，当且仅当 $X$ 具有一个充足线丛。

更精确地说，如果 $f:X\to\mathbb{P}^n_k$ 是一个局部闭浸入，那么我们得到一个充足线丛

$$
L=f^*\mathcal{O}(1)。
$$

反过来，如果 $L$ 是充足的，则存在 $m\geq 1$ 以及一个局部闭浸入

$$
f:X\to\mathbb{P}^n_k，
$$

使得

$$
L^{\otimes m}\cong f^*\mathcal{O}(1)。
$$

**推论 25.8**：若 $X$ 在 $k$ 上紧合，则 $X$ 是射影的，当且仅当 $X$ 具有一个充足线丛。

*证明*：利用定理 25.7，以及命题 25.3 所说的“射影等价于紧合且拟射影”，即可得到该推论。

[^校注-25-紧合性]: 校注：原文在此声称 $f$ 紧合，而这正是待证闭浸入性质的推论；本步只需使用已经假设的 $X/k$ 紧合，避免循环论证。
