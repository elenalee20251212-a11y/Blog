---
title: "代数几何 I 29：迈向层上同调与下一学期"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-29
category: mathematics/algebraic-geometry/scholze-ag1
order: 29
---

# 29. 迈向层上同调与下一学期（2017-02-09）

让我们考虑定理 28.7 中正合序列的一个例子。

**例 29.1**：令 $C=\mathbb{P}^1_k$，其中 $k$ 是某个代数闭域。我们断言，次数映射

$$
\operatorname{Div}(C)\longrightarrow\mathbb{Z},\qquad D=\sum_xn_x[x]\longmapsto\sum_xn_x
$$

具有如下性质：

1. 对所有 $f\in K^{\times}$，都有 $\deg(\operatorname{div}(f))=0$。
2. 给定 $D\in\operatorname{Div}(C)$ 且 $\deg(D)=0$，存在 $f\in K^{\times}$，使得 $D=\operatorname{div}(f)$。

这两个事实蕴含

$$
\operatorname{Pic}(\mathbb{P}^1_k)\cong\mathbb{Z}。[^46]
$$

*证明*：对于第 1 点，注意对所有 $f\in K^{\times}$，都有

$$
\sum_xv_x(f)=0，
$$

因为这正是命题 22.11 中的乘积公式。对于第 2 点，取

$$
D=\sum_xn_x[x]，\qquad\sum_xn_x=0。
$$

由于 $\operatorname{Spec}k[t]=\mathbb{A}^1_k\subseteq\mathbb{P}^1_k$，所以 $K=k(t)$。定义

$$
f=\prod_{x\in\mathbb{A}^1_k(k)=k}(t-x)^{n_x}\in k(t)。
$$

按定义，对所有 $x\in\mathbb{A}^1_k(k)$ 都有 $v_x(f)=n_x$；再由乘积公式及 $\sum_xn_x=0$，有

$$
v_\infty(f)=-\sum_{x\in\mathbb{A}^1_k(k)}n_x=0。
$$

因此 $\operatorname{div}(f)=D$，并且 $\operatorname{Pic}(\mathbb{P}^1_k)\cong\mathbb{Z}$。

对于其他曲线，我们注意到 Picard 群要难算得多，但总是有这个次数映射。

**命题 29.2（广义乘积公式）**：对所有 $f\in K^{\times}$，都有

$$
\deg(\operatorname{div}(f))=0。
$$

在本讲剩下的内容中，我们不会真正证明什么，不过我们所说的几乎所有内容都可以在下学期证明。

**推论 29.3**：次数映射唯一地分解为一个映射

$$
\deg:\operatorname{Pic}(C)\longrightarrow\mathbb{Z}。
$$

*证明*：这是命题 29.2 与正合序列的直接推论。

**定理 29.4**：线丛 $\mathcal{L}\in\operatorname{Pic}(C)$ 是充足的，当且仅当 $\deg(\mathcal{L})>0$。

*证明*：我们需要以下事实：当 $m\gg0$ 时，$\Gamma(C,\mathcal{L}^{\otimes m})$ 中有许多非零截面；不过，为证明这一点，我们通常使用 Riemann–Roch 定理。

为了陈述 Riemann–Roch 定理，我们需要定义典范丛。

**定义 29.5（Kähler 微分）**：回忆一下，若 $A$ 是一个 $k$-代数（其中 $k$ 可以是任意环），我们有一个 $A$-模 $\Omega^1_{A/k}$。按定义，它是装备了一个 $k$-线性导数

$$
d:A\longrightarrow M
$$

的泛 $A$-模 $M$，满足

$$
d(\lambda a+\eta b)=\lambda d(a)+\eta d(b)，\qquad d(ab)=ad(b)+bd(a)，\qquad a,b\in A，\ \lambda,\eta\in k。
$$

这里的“泛”是指：它是带有上述导数 $d$ 的初始 $A$-模。

**例 29.6**：例如，如果 $k$ 是一个域且 $A=k[t]$，那么

$$
\Omega^1_{k[t]/k}=k[t]\cdot dt，
$$

它就是秩为 $1$ 的自由模；而映射

$$
d:k[t]\longrightarrow\Omega^1_{k[t]/k}
$$

正如我们所期望的那样满足

$$
d\left(\sum_n\lambda_nt^n\right)=\sum_n n\lambda_nt^{n-1}dt。
$$

注意

$$
d(t^2)=d(t\cdot t)=2t\,dt，
$$

并且归纳可得

$$
d(t^n)=nt^{n-1}dt。
$$

**例 29.7**：类似地，我们有

$$
\Omega^1_{k[t_1,\ldots,t_n]/k}=\bigoplus_{i=1}^nk[t_1,\ldots,t_n]\cdot dt_i。
$$

其中 $f\in k[t_1,\ldots,t_n]$ 被映到

$$
df=\sum_{i=1}^n\frac{\partial f}{\partial t_i}dt_i。
$$

**备注 29.8**：在特征 $p>0$ 中，$df=0$ 并不意味着 $f$ 是常数，因为显然有诸如

$$
d(t^p)=pt^{p-1}dt=0
$$

这样的例子。

**命题 29.9**：映射 $A\to\Omega^1_{A/k}$ 与局部化相容，即

$$
\Omega^1_{A[S^{-1}]/k}=\Omega^1_{A/k}\otimes_AA[S^{-1}]。
$$

有了关于局部化的结果后，我们便可以在仿射概形拓扑的主开集基上定义一个层，并将其粘合起来，得到如下推论。

**推论 29.10**：若 $X$ 是定义在 $k$ 上的概形，则可以得到一个拟凝聚层 $\Omega^1_{X/k}$，使得对所有仿射开集 $U=\operatorname{Spec}A\subseteq X$，都有

$$
\Gamma(U,\Omega^1_{X/k})=\Omega^1_{A/k}。
$$

**命题 29.11**：若 $C$ 是域 $k$ 上的紧合正规曲线，则 $\Omega^1_{C/k}$ 是一个线丛。它被称为典范线丛，或者容易造成混淆地被称为典范因子。之所以令人混淆，是因为对一般曲线而言，没有任何一个典范因子会给出这个线丛。

**定义 29.12**：令 $C$ 是代数闭域 $k$ 上的紧合正规曲线，则 $C$ 的亏格 $g$（德语 Geschlecht）定义为 $\Gamma(C,\Omega^1_{C/k})$ 作为 $k$-向量空间的维数。这个维数必然是有限的。

现在可以陈述代数曲线理论中的基本定理之一；我们将在下学期看到并证明它。通常的证明使用相干层的上同调。

**定理 29.13（Riemann–Roch 定理）**：对代数闭域 $k$ 上的紧合正规曲线 $C$ 的所有线丛 $\mathcal{L}$，都有

$$
\dim_k\Gamma(C,\mathcal{L})-\dim_k\Gamma(C,\Omega^1_{C/k}\otimes\mathcal{L}^{\vee})=\deg\mathcal{L}+1-g。
$$

对曲线亏格的一种解释来自通常的拓扑概念。当 $k=\mathbb{C}$ 时，对于紧合正规曲线 $C$，$g$ 就是 $C(\mathbb{C})$（一个紧 Riemann 曲面）上的洞的数目。如果 $g=0$，这意味着 $C=\mathbb{P}^1_k$；而 $g=1$ 意味着 $C$ 是一条椭圆曲线。让我们在几个例子中看看 Riemann–Roch 定理。

**例 29.14**：若 $\mathcal{L}=\mathcal{O}_C$，则有

$$
\dim_k\Gamma(C,\mathcal{O}_C)-\dim_k\Gamma(C,\Omega^1_{C/k})=1-g，
$$

这是一个恒等式，因为利用亏格的定义以及习题单 12 的问题 4(ii)[^47]，我们实际上可以计算左边。

**例 29.15**：令 $\mathcal{L}=\Omega^1_{C/k}$，则得到

$$
\dim_k\Gamma(C,\Omega^1_{C/k})-\dim_k\Gamma(C,\mathcal{O}_C)=\deg\Omega^1_{C/k}+1-g。
$$

同样，我们可以直接计算等式左边，因此这说明

$$
\deg\Omega^1_{C/k}=2g-2。
$$

[^46]: 回忆一下，在习题单 9 的问题 2 中，我们证明了对所有 $n\geq1$，$\operatorname{Pic}(\mathbb{P}^n_k)\cong\mathbb{Z}$。

[^47]: 令 $k$ 是代数闭域，$X$ 是定义在 $k$ 上的约化连通概形。证明 $\Gamma(X,\mathcal{O}_X)=k$。

Riemann–Roch 定理的一个推论告诉我们

$$
\dim_k\Gamma(C,\mathcal{L})\geq\deg\mathcal{L}+1-g，
$$

且等号成立当且仅当

$$
\Gamma(C,\Omega^1_{C/k}\otimes\mathcal{L}^{\vee})=0。
$$

当 $\deg\mathcal{L}>2g-2$ 时确实如此，因为这时

$$
\deg(\Omega^1_{C/k}\otimes\mathcal{L}^{\vee})=\deg(\Omega^1_{C/k})-\deg\mathcal{L}<0，
$$

而如果 $\mathcal{L}'$ 是一个次数小于零的线丛，那么 $\mathcal{L}'$ 没有整体截面。事实上，若 $0\neq s\in\Gamma(C,\mathcal{L}')$，则

$$
\mathcal{L}'\cong\mathcal{O}_C(D)，\qquad D=\sum_xv_x(s)[x]。
$$

利用这一点，可以很容易证明任意正次数线丛都是充足的，反之亦然。

*证明思路*：首先假设 $\mathcal{L}$ 是充足的。取某个次数小于零的线丛 $\mathcal{L}'$，并取 $m\gg0$，使得 $\mathcal{L}'\otimes\mathcal{L}^{\otimes m}$ 是整体生成的。如果 $\deg\mathcal{L}\leq0$，那么 $\mathcal{L}'\otimes\mathcal{L}^{\otimes m}$ 的次数会小于零，这意味着它没有整体截面，矛盾。

现在取一个正次数线丛 $\mathcal{L}$。令 $\mathcal{I}\subseteq\mathcal{O}_C$ 是一个理想层。为了证明存在 $m\gg0$，使得 $\mathcal{I}\otimes\mathcal{L}^{\otimes m}$ 是整体生成的，只需证明：若线丛 $\mathcal{L}'$ 的次数大于或等于 $2g$，则 $\mathcal{L}'$ 是整体生成的。

为看出这一点，固定一个闭点 $x\in C$。则

$$
\mathcal{L}'\otimes\mathcal{O}_C(-[x])\subseteq\mathcal{L}'
$$

是由在 $x$ 处消失的截面组成的子层。我们计算它的次数为 $\mathcal{L}'$ 的次数减去 $1$，这大于 $2g-2$；然后使用 Riemann–Roch 定理得到

$$
\dim_k\Gamma(C,\mathcal{L}')=\deg\mathcal{L}'+1-g，
$$

从而

$$
\dim_k\Gamma(C,\mathcal{L}'\otimes\mathcal{O}_C(-[x]))=\deg\mathcal{L}'-g。
$$

这说明存在某个

$$
s\in\Gamma(C,\mathcal{L}')
$$

不属于 $\Gamma(C,\mathcal{L}'\otimes\mathcal{O}_C(-[x]))$ 的像；也就是说，截面 $s$ 不在 $x$ 处消失。

**例 29.16**：令 $E$ 是域 $k$ 上的一条椭圆曲线，它由仿射方程

$$
y^2=x^3+ax+b，\qquad\Delta=4a^3+27b^2\neq0
$$

在 $\mathbb{P}^2_k$ 中的紧化给出，即

$$
E=V(Y^2Z-X^3-aXZ^2-bZ^3)。
$$

这条曲线有一个无穷远点 $\infty\in E(k)$，由 $(0:1:0)$ 给出。Riemann–Roch 定理的一个推论说明

$$
E(k)\longrightarrow\operatorname{Pic}^1(E)，\qquad x\longmapsto\mathcal{O}([x])
$$

是双射；或者等价地，映射

$$
E(k)\longrightarrow\operatorname{Pic}^0(E)，\qquad x\longmapsto\mathcal{O}([x]-[\infty])
$$

是双射。因此

$$
\operatorname{Pic}(E)=E(k)\times\mathbb{Z}。
$$

特别地，$\operatorname{Pic}^0(E)$ 带有一个簇的结构。事实上，$E(k)$ 上存在一个阿贝尔群结构。

为证明上述双射，令 $\mathcal{L}\in\operatorname{Pic}^1(E)$。我们需要证明存在唯一的 $x\in E(k)$，使得 $\mathcal{L}=\mathcal{O}([x])$；但

$$
\deg\mathcal{L}=1>2g-2=0。
$$

于是 Riemann–Roch 定理给出

$$
\dim_k\Gamma(C,\mathcal{L})=\deg\mathcal{L}+1-g=1。
$$

所以除去 $k^{\times}$ 中的一个因子后，存在唯一的 $0\neq s\in\Gamma(C,\mathcal{L})$，使得

$$
\mathcal{L}\cong\mathcal{O}(D)，\qquad D=\sum_xv_x(s)[x]。
$$

然而

$$
\sum_xv_x(s)=\deg(D)=\deg\mathcal{L}=1，
$$

所以 $D=[x]$。$x$ 的唯一性来自 $s$ 的唯一性，并且总有一个包含映射

$$
\mathcal{O}_C\longrightarrow\mathcal{O}_C([x])=\mathcal{L}。
$$

让我们思考 $E(k)$ 上的这个群结构。取 $P,Q,R\in E(k)$ 共线，并令

$$
i:E\longrightarrow\mathbb{P}^2_k。
$$

于是

$$
\mathcal{O}([P]+[Q]+[R])=i^*\mathcal{O}_{\mathbb{P}^2_k}(1)，
$$

这与所选择的直线无关。现在考察 $\mathcal{O}([R]+[\overline{R}]+[\infty])$，其中 $\overline{R}$ 与 $R$ 及 $\infty$ 共线；由此得到

$$
\mathcal{O}([P]+[Q]-2[\infty])\cong\mathcal{O}([P]-[\infty])\cong\mathcal{O}([\overline{R}]-[\infty])，
$$

换言之，$P+Q-\overline{R}\in E(k)$。

