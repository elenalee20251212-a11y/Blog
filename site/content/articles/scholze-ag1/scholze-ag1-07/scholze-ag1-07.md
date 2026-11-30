---
title: "代数几何 I 7：仿射概形的结构层是环"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-07
category: mathematics/algebraic-geometry/scholze-ag1
order: 7
---

# 7. 仿射概形的结构层是环（2016-11-10）

今天给出环范畴与仿射概形范畴之间的等价背后的细节，也就是证明定理 6.21。

**定理 7.1**：把 $\operatorname{Spec}$ 看作从环与环同态组成的范畴到局部环空间与局部环空间态射组成的范畴的逆变函子，则 $\operatorname{Spec}$ 在其像上是满忠实的；我们把这个像称为仿射概形范畴。

有了这个定理，我们就知道仿射概形范畴与环范畴等价。现在将 $\operatorname{Spec}$ 看作从环范畴到仿射概形范畴的函子，其逆函子就是整体截面函子 $\Gamma$。对于拓扑空间 $X$ 上的层 $\mathcal F$，整体截面既记为 $\Gamma(X,\mathcal F)$，也记为 $\mathcal F(X)$。

**例 7.2**：设 $U=\operatorname{Spec}A$、$V=\operatorname{Spec}B$ 是两个仿射概形，取 $f\in A$、$g\in B$，并设有一个环映射

$$
\alpha:A[f^{-1}]\longrightarrow B[g^{-1}]，
$$

它在谱上诱导同构，因此

$$
\operatorname{Spec}\alpha:D(g)\longrightarrow D(f)
$$

是谱空间的同构。于是可以沿这个诱导映射 $\operatorname{Spec}\alpha$ 粘合，构造概形

$$
X=U\cup_{\operatorname{Spec}\alpha}V，
$$

这与习题单 4 的问题 4 类似，事实上是该问题的特殊情形。[^11]

作为一个具体例子，取 $A=\mathbb C[T]$、$B=\mathbb C[S]$，令

$$
\alpha:A[T^{-1}]\longrightarrow B[S^{-1}]
$$

为把 $T$ 送到 $S^{-1}$ 的映射。于是 $U=V=\operatorname{Spec}A=\mathbb A^1_{\mathbb C}$ 是 $\mathbb C$ 上的仿射直线（对其他域 $k$ 也有类似构造），而 $U$ 与 $V$ 的闭点集都只是 $\mathbb C$。沿 $\operatorname{Spec}\alpha$ 粘合 $U$ 与 $V$，得到一个概形 $X$；称其为 $\mathbb C$ 上的射影直线 $\mathbb P^1_{\mathbb C}$。为其赋予某种解析拓扑后，$X$ 的闭点集与球面 $S^2$ 同胚。这是一个表现得像黎曼球面的概形。

今天实际上不会证明定理 7.1，而是证明下面的定理。

**定理 7.3**：设 $(X,\mathcal O_X)$ 是一个局部环空间，$(Y,\mathcal O_Y)$ 是一个仿射概形，写作 $Y=\operatorname{Spec}B$。则有自然双射

$$
\operatorname{Hom}\bigl((X,\mathcal O_X),(Y,\mathcal O_Y)\bigr)
\longrightarrow\operatorname{Hom}\bigl(B,\Gamma(X,\mathcal O_X)\bigr)。
$$

*定理 7.3 $\Rightarrow$ 定理 7.1 的证明*：当 $(X,\mathcal O_X)=\operatorname{Spec}A$ 时，定理 7.3 的同构说明 $\operatorname{Spec}$ 是满忠实的。

*定理 7.3 的证明*：下面两部分都依赖于这样一种做法：只知道映射在整体截面上的作用，就构造空间之间的映射。这一做法在很大程度上需要我们的环空间满足局部性；这一点将在证明中体现出来。

*单射性*　给定 $(f,f^{\#})$，以及另一个

$$
(g,g^{\#}):(X,\mathcal O_X)\longrightarrow(Y,\mathcal O_Y)，
$$

假设它们在整体截面上诱导相同的映射

$$
\varphi:B=\mathcal O_Y(Y)\longrightarrow\mathcal O_X(X)。
$$

先断言 $f=g$。为此取 $x\in X$，有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\mathcal O_X(X) \arrow[r] & \mathcal O_{X,x} \\
B=\mathcal O_Y(Y) \arrow[u,"\varphi"] \arrow[r] & B_{\mathfrak q}=\mathcal O_{Y,f(x)} \arrow[u,"f_x^{\#}"'] & \text{(7.4)}
\end{tikzcd}
```

其中 $\mathfrak q$ 是与 $f(x)\in Y=\operatorname{Spec}B$ 对应的 $B$ 的素理想，$\mathfrak m_x$ 表示 $\mathcal O_{X,x}$ 的极大理想，而 $f_x^{\#}$ 是一个局部映射。[^12] $\mathfrak m_x$ 在 $B$ 中的原像是 $\mathfrak q$，沿着图表的右下角，它对应于 $f(x)$；另一方面，图表的左上角说明这个原像只依赖于 $\varphi$。

对 $g$ 重复同样的论证，得到 $f(x)=g(x)$，因为这两个论证都只依赖于 $\varphi$。所以 $f=g$。

现在要证明 $f^{\#}=g^{\#}$，或者等价地证明 $f^{\flat}=g^{\flat}$。由于这些主开集构成 $Y=\operatorname{Spec}B$ 的拓扑基，只需在所有 $s\in B$ 的 $U=D(s)$ 上检查。我们有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=6em,row sep=large]
B=\mathcal O_Y(Y) \arrow[r,"\varphi"] \arrow[d,"\operatorname{res}^{Y}_{U}"'] & \mathcal O_X(X) \arrow[r,equal] \arrow[d,"\operatorname{res}^{X}_{f^{-1}(U)}"] & (f_*\mathcal O_X)(Y) \arrow[d,"\operatorname{res}^{Y}_{U}"] \\
B[s^{-1}]=\mathcal O_Y(U) \arrow[r,"f^{\flat}(U)=g^{\flat}(U)"'] & \mathcal O_X(f^{-1}(U)) \arrow[r,equal] & (f_*\mathcal O_X)(U)
\end{tikzcd}
```

图中的限制映射上标按其定义写为 $X$。[^校注-7-限制]

注意，$\mathcal O_X(f^{-1}(U))$ 通过环映射 $B\to\mathcal O_X(f^{-1}(U))$ 获得了一个 $B$-代数结构。一般来说，至多存在一个 $B$-代数映射 $B[s^{-1}]\to C$；它存在当且仅当 $s$ 在 $C$ 中可逆。这说明对拓扑基中的所有 $U$ 都有 $f^{\flat}(U)=g^{\flat}(U)$，于是

$$
f^{\flat}=g^{\flat}\Longleftrightarrow f^{\#}=g^{\#}。
$$

因此定理 7.3 的映射是单射的。

有趣的部分是满射性，它分为三个小节。令

$$
\varphi:B\longrightarrow\mathcal O_X(X)
$$

是一个环映射，我们需要构造一个映射

$$
(f,f^{\#}):(X,\mathcal O_X)\longrightarrow(\operatorname{Spec}B,\mathcal O_{\operatorname{Spec}B})。
$$

*定义 $f:X\to Y$*　由围绕图表 7.4 的讨论，我们知道对 $x\in X$ 应当如何做：

$$
B\xrightarrow{\varphi}\mathcal O_X(X)\longrightarrow\mathcal O_{X,x}\supseteq\mathfrak m_x。
$$

令 $\mathfrak q\subseteq B$ 为 $\mathfrak m_x$ 的原像，并定义 $f(x)=y$，其中 $y\in\operatorname{Spec}B=Y$ 是与 $\mathfrak q\subseteq B$ 对应的点。

*连续性*　给定一般的局部环空间 $X$，对于 $t\in\mathcal O_X(X)$，定义

$$
D(t)=\{x\in X\mid t_x\notin\mathfrak m_x\subseteq\mathcal O_{X,x}\}
=\{x\in X\mid t_x\ne0\in k(x)\}，
$$

这与我们的主开集类似。当 $X$ 是仿射概形时，它们就是主开子集。我们断言 $D(t)\subseteq X$ 总是开集，并且截面 $t|_{D(t)}$ 在 $\mathcal O_X(D(t))$ 中可逆。这两个性质都可以在 $x\in D(t)$ 附近局部检查，因为逆元如果存在就是唯一的，所以局部逆元会自动粘合。

由于 $t_x\notin\mathfrak m_x\subseteq\mathcal O_{X,x}$，注意到 $t_x\in\mathcal O_{X,x}$ 是可逆的。[^13] 因此存在包含 $x$ 的某个开集 $U\subseteq X$，使 $v\in\mathcal O_X(U)$ 满足

$$
t_xv_x=1\in\mathcal O_{X,x}，
$$

并且在将 $U$ 取得足够小时，有

$$
t|_U\,v|_U=1\in\mathcal O_X(U)。
$$

于是 $t|_U$ 可逆，这说明 $U\subseteq D(t)$，所以 $D(t)$ 包含 $x$ 的一个开邻域，并且 $t$ 在 $U$ 上可逆。

为了证明我们的赋值是连续的，需要检验对每个 $s\in B$，$f^{-1}(D(s))$ 在 $X$ 中是开集。然而我们有

$$
f^{-1}(D(s))=\{x\in X\mid\varphi(s)_x\notin\mathfrak m_x\subseteq\mathcal O_{X,x}\}=D(\varphi(s))。
$$

因此这个赋值是连续的。

*定义 $f^{\flat}:\mathcal O_Y\to f_*\mathcal O_X$*　只需定义相容的映射

$$
f^{\flat}(D(s)):\mathcal O_Y(D(s))\longrightarrow(f_*\mathcal O_X)(D(s))，
$$

使以下图表交换：

```tikz {embedFontCss=true}
\begin{tikzcd}
B[s^{-1}]=\mathcal O_Y(D(s)) \arrow[r,"f^{\flat}(D(s))"] & (f_*\mathcal O_X)(D(s))=\mathcal O_X(D(\varphi(s))) \\
B \arrow[r,"\varphi"'] \arrow[u] & \mathcal O_X(X)=(f_*\mathcal O_X)(Y) \arrow[u]
\end{tikzcd}
```

再次地，至多存在一个使上述图表交换的 $f^{\flat}(D(s))$；它存在当且仅当

$$
\varphi(s)|_{D(\varphi(s))}\in\mathcal O_X(D(\varphi(s)))
$$

是可逆的，而我们已经证明了这一点。于是得到一个带环空间的映射 $f^{\flat}$，但还要检查其伴随映射 $f^{\#}$ 在茎上诱导局部映射。

*伴随映射 $f^{\#}:(f^{-1}\mathcal O_Y)_x\to\mathcal O_{X,x}$ 是局部映射*　回忆，$f(x)\in Y$ 对应于 $\mathfrak q\subseteq B$，其中 $\mathfrak q$ 是复合映射

$$
B\longrightarrow\mathcal O_X(X)\longrightarrow\mathcal O_{X,x}
$$

下 $\mathfrak m_x$ 的原像。又因为 $\mathcal O_{Y,f(x)}=B_{\mathfrak q}$，有如下决定 $f_x^{\#}$ 的交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
B \arrow[r,"\varphi"] \arrow[d] & \mathcal O_X(X) \arrow[d] & \\
B_{\mathfrak q}=\mathcal O_{Y,f(x)} \arrow[r,"f_x^{\#}"'] & \mathcal O_{X,x} & \text{(7.5)}
\end{tikzcd}
```

我们希望有

$$
(f_x^{\#})^{-1}(\mathfrak m_x)=\mathfrak m_{f(x)}=\mathfrak qB_{\mathfrak q}\subseteq B_{\mathfrak q}。
$$

为此注意，对于仿射谱，规范映射

$$
\operatorname{Spec}B_{\mathfrak q}\longrightarrow\operatorname{Spec}B
$$

是单射。这意味着，在将等式拉回到 $B_{\mathfrak q}$ 后，可以在 $\operatorname{Spec}B$ 中检验它。而这由图表 7.5 立即得到。因此我们的映射是局部的，证明完成！

既然我们知道了为什么要研究仿射概形（为了利用几何、拓扑与同调代数处理交换代数，反之亦然），以及一般概形，现在可以研究构造概形的新方法。

**定义 7.6**：带环空间的态射

$$
(f,f^{\#}):(X,\mathcal O_X)\longrightarrow(Y,\mathcal O_Y)
$$

称为开浸入，如果 $f:X\to Y$ 是开嵌入且

$$
f^{\#}:f^{-1}\mathcal O_Y\longrightarrow\mathcal O_X
$$

是同构。等价地，存在一个开子集 $U\subseteq Y$，使

$$
(X,\mathcal O_X)\cong(U,\mathcal O_Y|_U)，
$$

并且这个同构使得 $(X,\mathcal O_X)\to(Y,\mathcal O_Y)$ 经过包含映射

$$
(U,\mathcal O_Y|_U)\longrightarrow(Y,\mathcal O_Y)
$$

分解。

**命题 7.7**：设 $(Y,\mathcal O_Y)$ 是一个概形，且 $(X,\mathcal O_X)\to(Y,\mathcal O_Y)$ 是一个开浸入，则 $(X,\mathcal O_X)$ 也是概形。

**备注 7.8（注意）**：这件事并不像看起来那样显然！事实上，如果 $(X,\mathcal O_X)$ 是一个概形，并且它可以嵌入某个仿射概形，则称 $(X,\mathcal O_X)$ 为拟仿射概形（见习题单 14 的问题 2），[^14]但它不一定是仿射的。考察下面的例子。

**例 7.9**：令

$$
(Y,\mathcal O_Y)=\operatorname{Spec}k[T_1,T_2]=\mathbb A^2_k
$$

为 $k$ 上的仿射平面，其中 $k$ 是代数闭域。取

$$
U=Y\setminus\{(0,0)\}=D(T_1)\cup D(T_2)，
$$

则 $(U,\mathcal O_Y|_U)$ 是一个非仿射概形。

如果它是仿射的，那么 $U\cong\operatorname{Spec}A$ 且 $\mathcal O_Y(U)=A$。但利用覆盖 $U_1=D(T_1)$、$U_2=D(T_2)$，其交集为 $U_1\cap U_2=D(T_1T_2)$，可以计算 $U$ 的整体截面。于是 $\mathcal O_Y(U)$ 是以下一对映射的等化子：

$$
\mathcal O_Y(U_1)\times\mathcal O_Y(U_2)\longrightarrow\mathcal O_Y(U_1\cap U_2)，
$$

即

$$
k[T_1^{\pm1},T_2]\times k[T_1,T_2^{\pm1}]
\longrightarrow k[T_1^{\pm1},T_2^{\pm1}]。
$$

这意味着，若

$$
f=\sum_{i,j}a_{i,j}T_1^iT_2^j\in k[T_1^{\pm1},T_2]
$$

与

$$
g=\sum_{i,j}b_{i,j}T_1^iT_2^j\in k[T_1,T_2^{\pm1}]
$$

相同，当且仅当它们实际上是多项式，而不是 Laurent 多项式。然而这将意味着

$$
\mathcal O_Y(U)=A=k[T_1,T_2]。
$$

这又意味着

$$
(U,\mathcal O_Y|_U)\longrightarrow\operatorname{Spec}A=(Y,\mathcal O_Y)
$$

是一个同构，但事实并非如此，所以 $U$ 不是仿射的。

*命题 7.7 的证明*：设 $(Y,\mathcal O_Y)$ 是一个概形，$U$ 是 $Y$ 的一个开子集。我们证明 $(U,\mathcal O_Y|_U)$ 是一个概形。在命题中，$(U,\mathcal O_Y|_U)$ 就是 $(X,\mathcal O_X)$ 的像。

设 $\{V_i\}$ 是一族开集，使

$$
Y=\bigcup_iV_i，\qquad V_i\cong\operatorname{Spec}B_i。
$$

对于每个 $x\in U$，可以取某个 $i$ 使 $x\in V_i$，那么 $V_i\cap U\subseteq V_i$ 是 $x$ 的一个开邻域。这意味着存在 $f\in B_i$，使

$$
x\in D_{V_i}(f)\subseteq V_i\cap U，
$$

记

$$
U_x=D_{V_i}(f)\subseteq V_i。
$$

于是

$$
\Gamma(U_x,\mathcal O_Y|_{U_x})
=\Gamma\bigl(U_x,(\mathcal O_Y|_{V_i})|_{U_x}\bigr)
=B_i[f^{-1}]，
$$

这是一个仿射概形。因此当 $x$ 变化时，所有的 $U_x$ 覆盖 $U$。

[^11]: 在这个习题中，我们证明带双原点的环 $A$ 上的仿射直线，以及环 $A$ 上的射影直线，都不是仿射概形。我们分别将它们构造为沿同构 $\operatorname{Spec}A[T^{\pm1}]\to\operatorname{Spec}A[T^{\pm1}]$ 粘合 $\operatorname{Spec}A[T]$ 与 $\operatorname{Spec}A[T]$ 得到的概形，其中该同构分别把 $T$ 送到 $T$ 与 $T'$。

[^12]: 下面的论证需要这个映射是局部的，这正是使用环空间实际上是局部环空间这一假设的重要性。

[^13]: 这里确实需要局部环空间。

[^14]: 这些习题刻画了仿射概形：它们是具有开浸入 $X\to\operatorname{Spec}\Gamma(X,\mathcal O_X)$ 的概形，或者等价地，$\mathcal O_X$ 是一个充足线丛。

[^校注-7-限制]: 校注：原图误标为 $\operatorname{res}^{Y}_{f^{-1}(U)}$；该映射的定义域是 $\mathcal O_X(X)$，故应为 $\operatorname{res}^{X}_{f^{-1}(U)}$。
