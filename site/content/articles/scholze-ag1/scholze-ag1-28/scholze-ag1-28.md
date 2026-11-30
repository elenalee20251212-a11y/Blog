---
title: "代数几何 I 28：曲线的因子与 Picard 群"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-28
category: mathematics/algebraic-geometry/scholze-ag1
order: 28
---

# 28. 曲线的因子与 Picard 群（2017-02-07）

我们最后两讲的重点将是讨论曲线上的线丛。曲线上的向量丛是当前非常活跃的研究领域，并且与几何 Langlands 纲领有关。

在本讲及下一讲中，令 $C$ 是域 $k$ 上的紧合正规曲线，其中 $k$ 将取为代数闭域。

**定义 28.1**：

1. 曲线 $C$ 上的一个因子是形如

   $$
   D=\sum_{x\in C_{\mathrm{closed}}}n_x[x]
   $$

   的形式和，其中 $n_x\in\mathbb{Z}$，并且几乎所有 $n_x$ 都等于 $0$。换言之，$C$ 上因子的（阿贝尔）群 $\operatorname{Div}(C)$ 是以闭点集为基的自由阿贝尔群。为使一些公式更简洁，我们经常不说明 $x\in C$ 是闭点；但在最后两讲讨论因子时，我们始终指 $x\in C$ 且 $x$ 是闭点。

2. 若对所有闭点 $x\in C$ 都有 $n_x\geq 0$，则称 $D\in\operatorname{Div}(C)$ 是有效因子。我们将有效因子的半群记为 $\operatorname{Div}^+(C)\subseteq\operatorname{Div}(C)$。

3. 令 $D\in\operatorname{Div}(C)$，我们定义 $\mathcal{O}_C$-模 $\mathcal{O}_C(D)$ 如下：

   $$
   \Gamma(U,\mathcal{O}_C(D))=\bigl\{f\in K\mid\forall x\in U\text{ 闭点},\ v_x(f)\geq-n_x\bigr\}，
   $$

   其中 $v_x:K\to\mathbb{Z}$ 是对应于 $x$ 的离散赋值，$K=K(C)$ 是 $C$ 的函数域，而 $U\subseteq C$ 是一个非空开子集。

我们可以很容易构造因子，并且在一些情形下已经可以具体看出 $\mathcal{O}_C(D)$。

**例 28.2**：

1. 如果我们的因子是唯一的零因子 $D=0$，那么 $\mathcal{O}_C(D)=\mathcal{O}_C$。事实上，对所有 $U=\operatorname{Spec}A\subseteq C$，我们有

   $$
   \begin{aligned}
   \Gamma(U,\mathcal{O}_C)&=A\\
   &=\bigl\{f\in K=\operatorname{Frac}A\mid\forall x\in\operatorname{Spec}_{\max}A，\ f\in A_x\bigr\}\\
   &=\bigl\{f\in K\mid\forall x，\ v_x(f)\geq0\bigr\}=\Gamma(U,\mathcal{O}_C(D))，
   \end{aligned}
   $$

   因为 $A_x$ 正是所有满足 $v_x(f)\geq0$ 的 $f\in K$ 所组成的集合。

2. 如果 $D=-[x]$，其中 $x\in C$ 是某个闭点，那么 $\mathcal{O}_C(D)$ 是约化闭子概形 $\{x\}\subseteq C$ 的理想层，也就是说

   $$
   \Gamma(U,\mathcal{O}_C(D))=\bigl\{f\in\mathcal{O}_C(U)\mid f_x\in\mathfrak{m}_x\subseteq\mathcal{O}_{C,x}\bigr\}。
   $$

   事实上，按定义有

   $$
   \Gamma(U,\mathcal{O}_C(D))=\bigl\{f\in\Gamma(U,\mathcal{O}_C(0))=\Gamma(U,\mathcal{O}_C)\mid v_x(f)\geq1\bigr\}。
   $$

3. 如果 $D=-n[x]$，其中 $n\geq0$，那么 $\mathcal{O}_C(D)\subseteq\mathcal{O}_C$ 是由在 $x$ 处零点阶数大于 $n$ 的函数组成的子层。

4. 如果 $D=n[x]$ 且 $n\geq0$，那么 $\mathcal{O}_C(D)\supseteq\mathcal{O}_C$ 是由在 $x$ 处极点阶数至多为 $n$ 的函数组成的子层。

现在给出说明 $\operatorname{Div}(C)$ 与 $\operatorname{Pic}(C)$ 之间联系的命题。

**命题 28.3**：对任意因子 $D\in\operatorname{Div}(C)$，$\mathcal{O}_C$-模 $\mathcal{O}_C(D)$ 是一个线丛。

*证明*：令

$$
D=\sum_xn_x[x]。
$$

固定一个闭点 $x\in C$。我们希望看到，存在 $x$ 的一个开邻域 $U$，使得

$$
\mathcal{O}_C(D)|_U\cong\mathcal{O}_U。
$$

取某个 $f\in K=\operatorname{Frac}\mathcal{O}_{C,x}$，使得 $v_x(f)=-n_x$。先假设 $-n_x\geq0$，于是 $f\in\mathcal{O}_{C,x}$。我们可以找到 $x$ 的一个开邻域 $U$，满足下列三个性质：

1. $f\in\Gamma(U,\mathcal{O}_C)$；
2. 对所有 $y\neq x$ 且 $y\in U$ 为闭点，都有 $n_y=0$；
3. 对所有 $y\neq x$ 且 $y\in U$ 为闭点，都有 $v_y(f)=0$。

确实，由茎的定义，我们可以找到满足性质 1 的 $U$。从 $U$ 中移除所有满足 $n_y\neq0$ 且 $y\neq x$ 的 $y\in U$，就能保证性质 2；由于这样的 $y$ 也是闭点，所以 $U$ 仍然是开集。为保证性质 3，注意到 $V(f)\subsetneq U$，所以它是零维且有限型的，因而是有限个点组成的集合。因此我们可以将 $U$ 换成

$$
U\setminus\bigl(V(f)\setminus\{x\}\bigr)，
$$

这样便得到性质 3，因为 $f$ 在 $U\setminus\{x\}$ 上可逆。

现在我们断言有如下交换图，其中各个同构如上所标记：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large, row sep=large]
\mathcal{O}_U \arrow[r, "\cong"] \arrow[d, hook] & \mathcal{O}_C(D)|_U \arrow[d, hook] \\
K \arrow[r, "f"] & K
\end{tikzcd}
```

为了证明这一断言，注意对所有开集 $V\subseteq U$，都有

$$
\mathcal{O}_U(V)=\bigl\{g\in K\mid\forall y\in V，\ v_y(g)\geq0\bigr\}\xrightarrow[\cong]{\ \cdot f\ }\bigl\{g\in K\mid\forall y\in V，\ v_y(g)\geq v_y(f)\bigr\}。
$$

现在利用我们选取的 $U$ 具有上述三个性质这一事实，得到

$$
\bigl\{g\in K\mid\forall y\in V，\ v_y(g)\geq-n_y\bigr\}=\Gamma(V,\mathcal{O}_U(D))。
$$

因此 $\mathcal{O}_C(D)|_U\cong\mathcal{O}_U$，如所需。若 $-n_x<0$，则作同样的论证，只是使用 $f^{-1}\in\mathcal{O}_{C,x}$ 以及同构

$$
\mathcal{O}_U\xrightarrow{\ f^{-1}\ }\mathcal{O}_C(D)|_U。
$$

如果回忆 $\operatorname{Div}(C)$ 与 $\operatorname{Pic}(C)$ 上的群结构，那么我们自然会期待如下引理。

**引理 28.4**：对两个因子 $D,D'\in\operatorname{Div}(C)$，存在一个典范同构

$$
\mathcal{O}_C(D)\otimes_{\mathcal{O}_C}\mathcal{O}_C(D')\longrightarrow\mathcal{O}_C(D+D')。
$$

*证明*：我们先构造正确的映射。需要构造相容的映射

$$
\Gamma(U,\mathcal{O}_C(D))\otimes_{\Gamma(U,\mathcal{O}_C)}\Gamma(U,\mathcal{O}_C(D'))\longrightarrow\Gamma(U,\mathcal{O}_C(D+D'))。
$$

若

$$
f\in\Gamma(U,\mathcal{O}_C(D))=\bigl\{f\in K\mid\forall x\in U，\ v_x(f)\geq-n_x\bigr\}
$$

且 $g\in\Gamma(U,\mathcal{O}_C(D'))$，后者有类似的描述，其中

$$
D=\sum_xn_x[x]，\qquad D'=\sum_xn'_x[x]，
$$

那么

$$
fg\in\bigl\{h\in K\mid\forall x\in U，\ v_x(h)\geq-n_x-n'_x\bigr\}=\Gamma(U,\mathcal{O}_C(D+D'))。
$$

这个同构可以在茎的层面检查。令 $x\in C$ 是一个闭点，则

$$
\mathcal{O}_C(D)_x=\omega^{-n_x}\cdot\mathcal{O}_{C,x}，
$$

其中 $\omega\in\mathcal{O}_{C,x}$ 是这个赋值环的均匀化元，所以 $v_x(\omega)=1$。类似地，

$$
\mathcal{O}_C(D')_x=\omega^{-n'_x}\cdot\mathcal{O}_{C,x}。
$$

茎的张量积不会涉及潜在的层化，所以有

$$
\begin{aligned}
\bigl(\mathcal{O}_C(D)\otimes_{\mathcal{O}_C}\mathcal{O}_C(D')\bigr)_x
&=\mathcal{O}_C(D)_x\otimes_{\mathcal{O}_{C,x}}\mathcal{O}_C(D')_x\\
&=\omega^{-n_x-n'_x}\cdot\mathcal{O}_{C,x}=\mathcal{O}_C(D+D')_x。
\end{aligned}
$$

**推论 28.5**：存在一个阿贝尔群的自然映射

$$
\operatorname{Div}(C)\longrightarrow\operatorname{Pic}(C)，\qquad D\longmapsto\mathcal{O}_C(D)。
$$

*证明*：直接由引理 28.4 得出。

**命题 28.6**：映射

$$
\operatorname{Div}(C)\longrightarrow\operatorname{Pic}(C)
$$

是满射。

*证明*：令 $\mathcal{L}$ 是 $C$ 上的线丛，$\eta\in C$ 是泛点，并令

$$
K=K(C)=\mathcal{O}_{C,\eta}
$$

是函数域。于是茎 $\mathcal{L}_\eta$ 是一个一维 $K$-向量空间。取一个 $K$-向量空间同构

$$
\mathcal{L}_\eta\cong K，
$$

它将 $1\in K$ 映到 $s\in\mathcal{L}_\eta$。取某个非空开子集 $U\subseteq C$，使得

$$
s\in\Gamma(U,\mathcal{L})\subseteq\mathcal{L}_\eta。
$$

对所有闭点 $x\in C$，我们都有包含映射

$$
\mathcal{L}_x\lhook\joinrel\longrightarrow\mathcal{L}_\eta\cong K=\operatorname{Frac}\mathcal{O}_{C,x}，
$$

其中 $\mathcal{L}_x$ 是一个秩为 $1$ 的自由 $\mathcal{O}_{C,x}$-模。这意味着存在某个 $n_x\in\mathbb{Z}$，使得

$$
\mathcal{L}_x=\bigl\{f\in K\mid v_x(f)\geq-n_x\bigr\}。
$$

具体地，取生成元 $f_x\in\mathcal{L}_x$，将其映到 $\mathcal{L}_\eta\cong K$ 中，并令

$$
-n_x=v_x(f_x)。
$$

我们断言几乎所有 $n_x$ 都为 $0$。为看出这一点，取如上所述的 $U$，使得 $s\in\Gamma(U,\mathcal{L})$，并令

$$
U'=U\setminus V(s)\subseteq U
$$

是一个非空真开子集。只需证明对所有 $x\in U'$ 都有 $n_x=0$。然而，当 $x\in U'$ 时，$s_x\in\mathcal{L}_x$ 是一个生成元，因为 $x\notin V(s)$。于是 $\mathcal{L}_x\lhook\joinrel\longrightarrow\mathcal{L}_\eta\cong K$ 将 $s_x$ 映到 $s=s_\eta$，而后者对应于 $1$ 的单位。因此

$$
n_x=v_x(1)=0。
$$

现在构造因子

$$
D=\sum_xn_x[x]\in\operatorname{Div}(C)。
$$

令 $K$ 表示常值层，即对 $C$ 的每个非空开子集 $V$，都有 $\Gamma(V,K)=K$。$\mathcal{O}_C(D)$ 与 $\mathcal{L}$ 都嵌入到 $K$ 中，后者通过映射 $\mathcal{L}_\eta\cong K$ 嵌入。它们是 $K$ 的两个子丛，且具有相同的茎，因此

$$
\mathcal{O}_C(D)=\mathcal{L}。
$$

对任意 $f\in K^{\times}$，我们可以构造因子

$$
\operatorname{div}(f)=\sum_{x\in C_{\mathrm{closed}}}v_x(f)[x]。
$$

注意，如果存在 $U,U'$，使得 $f\in\Gamma(U,\mathcal{O}_C)$ 且 $f^{-1}\in\Gamma(U',\mathcal{O}_C)$，那么对所有 $x\in U\cap U'$ 都有 $v_x(f)=0$。

现在给出如下定理；它告诉我们，如果知道曲线 $C$ 的函数域与因子，就可以计算 $C$ 的 Picard 群。

**定理 28.7**：如下序列是正合的：

$$
0\longrightarrow k^{\times}\longrightarrow K^{\times}\longrightarrow\operatorname{Div}(C)\longrightarrow\operatorname{Pic}(C)\longrightarrow0。
$$

*证明*：首先证明上述序列中相邻两个映射的所有复合都是零。若 $f\in k^{\times}\subseteq K^{\times}$，则对所有 $x\in C$ 都有 $v_x(f)=0$，所以

$$
\operatorname{div}(f)=0。
$$

对 $f\in K^{\times}$，令 $D=\operatorname{div}(f)$，我们希望看到 $\mathcal{O}_C(D)\cong\mathcal{O}_C$。然而，对所有 $U\subseteq C$，都有

$$
\Gamma(U,\mathcal{O}_C(D))=\bigl\{g\in K\mid\forall x\in U，\ v_x(g)\geq-v_x(f)\bigr\}\xrightarrow[\cong]{\ \cdot f\ }\bigl\{g\in K\mid\forall x\in U，\ v_x(g)\geq0\bigr\}=\Gamma(U,\mathcal{O}_C)。
$$

因此 $\mathcal{O}_C(\operatorname{div}(f))\cong\mathcal{O}_C$，如所需。

现在证明正合性。显然 $k^{\times}\lhook\joinrel\longrightarrow K^{\times}$ 是单射，因为这是一个域扩张。

我们现在要证明：若 $f\in K^{\times}$ 且 $\operatorname{div}(f)=0$，则 $f\in k^{\times}$。若 $\operatorname{div}(f)=0$，则对所有闭点 $x\in C$ 都有 $v_x(f)=0$。因此

$$
f\in\Gamma(C,\mathcal{O}_C)=\bigl\{f\in K\mid\forall x\in C，\ v_x(f)\geq0\bigr\}。
$$

但由于 $C$ 是紧合整概形，且 $k$ 是代数闭域，习题单 12 的问题 4(ii)[^45] 告诉我们

$$
\Gamma(C,\mathcal{O}_C)=k。
$$

所以 $f\in k^{\times}$。

[^45]: 令 $k$ 是代数闭域，$X$ 是定义在 $k$ 上的约化连通概形。证明 $\Gamma(X,\mathcal{O}_X)=k$。

给定 $D\in\operatorname{Div}(C)$，且 $\mathcal{O}_C(D)\cong\mathcal{O}_C$，我们希望找到 $f\in K^{\times}$，使得 $\operatorname{div}(f)=D$。设

$$
\mathcal{O}_C(D)\cong\mathcal{O}_C。
$$

在泛点 $\eta$ 处局部化，得到典范同构

$$
\mathcal{O}_C(D)_\eta\cong K，\qquad\mathcal{O}_{C,\eta}\cong K，
$$

所以有一个 $K$-向量空间同构

$$
\mathcal{O}_C(D)_\eta\cong\mathcal{O}_{C,\eta}，
$$

它由某个 $f\in K^{\times}$ 给出的乘法定义。我们断言这就是所要寻找的 $f$，即 $\operatorname{div}(f)=D$。为看出这一点，像往常一样考察所有闭点 $x\in C$ 处的茎。我们得到

$$
\mathcal{O}_C(D)_x=\bigl\{g\in K\mid v_x(g)\geq-n_x\bigr\}\xrightarrow[\cong]{\ \cdot f\ }\mathcal{O}_{C,x}=\bigl\{g\in K\mid v_x(g)\geq0\bigr\}。
$$

因此 $v_x(f)=n_x$，从而 $\operatorname{div}(f)=D$。

正合性的最后一项检查，即 $\operatorname{Pic}(C)$ 处的满射性，正是命题 28.6。

