---
title: "代数几何 I 6：局部环空间与概形"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-06
category: mathematics/algebraic-geometry/scholze-ag1
order: 6
---

# 6. 局部环空间与概形（2016-11-08）

先回忆局部环。（今天一开始会有许多定义。）

**定义 6.1**：如果环 $A$ 有唯一的极大理想 $\mathfrak m_A$，则称 $A$ 是一个局部环。

在这种情形下，注意 $A\setminus\mathfrak m_A$ 中的所有元素都是可逆的。反过来，如果 $A$ 是一个环，$I\subsetneq A$ 是一个理想，并且 $A\setminus I$ 中的所有元素都是可逆的，那么 $A$ 是局部环，且 $\mathfrak m_A=I$。

**定义 6.2**：如果谱空间 $X$ 有唯一的闭点，则称 $X$ 是局部的。

下面的引理是上述两个定义的显然推论，也解释了命名约定（或者说是一个极其巧合的现象）。

**引理 6.3**：环 $A$ 是局部环，当且仅当 $\operatorname{Spec}A$ 是局部谱空间。

*证明*：仿射概形 $\operatorname{Spec}A$ 的闭点恰好是极大理想。

**定义 6.4**：局部环之间的态射 $\varphi:A\to B$ 称为局部态射，如果

$$
\varphi^{-1}(\mathfrak m_B)=\mathfrak m_A，
$$

即它保持局部结构。局部谱空间之间的映射 $f:X\to Y$ 称为局部的，如果它把 $X$ 的闭点映到 $Y$ 的闭点。

下一个引理不需要证明。

**引理 6.5**：局部环的态射 $\varphi:A\to B$ 是局部的，当且仅当相应的

$$
\operatorname{Spec}B\longrightarrow\operatorname{Spec}A
$$

是局部的。

**定义 6.6**：给定环 $A$ 与素理想 $\mathfrak p\subseteq A$，$A$ 在 $\mathfrak p$ 处的局部化为

$$
A_{\mathfrak p}=A[(A\setminus\mathfrak p)^{-1}]。
$$

给定谱空间 $X$ 与 $x\in X$，$X$ 在 $x$ 处的局部化为

$$
X_x=\bigcap_{U\ni x}U。
$$

下面这个可预料的命题实际上值得写出几行讨论。

**命题 6.7**：给定谱空间 $X$、点 $x\in X$、环 $A$ 以及素理想 $\mathfrak p\subseteq A$。

1. 环 $A_{\mathfrak p}$ 是局部环，其极大理想为 $\mathfrak pA_{\mathfrak p}$；
2. 谱空间 $X_x$ 是局部谱空间；
3. 如果 $X=\operatorname{Spec}A$，则有映射 $A\to A_{\mathfrak p}$，并且

   $$
   \operatorname{Spec}A_{\mathfrak p}\cong X_x，
   $$

   其中 $x$ 对应于 $X=\operatorname{Spec}A$ 中的 $\mathfrak p$。

*证明*：对于第 3 部分，将 $A_{\mathfrak p}$ 重写为以下滤过余极限：

$$
A_{\mathfrak p}=\mathop{\operatorname{colim}}_{f\notin\mathfrak p}A[f^{-1}]。
$$

这意味着 $\operatorname{Spec}A_{\mathfrak p}$ 可以重写为以下共滤极限：

$$
\operatorname{Spec}A_{\mathfrak p}=\varprojlim_{f\notin\mathfrak p}\operatorname{Spec}A[f^{-1}]=\varprojlim_{f\notin\mathfrak p}D(f)=\bigcap_{f\notin\mathfrak p}D(f)=X_x。
$$

对于第 2 部分，设 $x\ne y\in X_x$ 是一个闭点，则 $X_x\setminus\{y\}$ 是开集，这意味着存在某个 $U\subseteq X$，使 $x\in U$ 且 $y\notin U$。于是

$$
y\notin\bigcap_{U\ni x}U=X_x，
$$

矛盾。特别地，$X_x$ 至多有一个闭点；另一方面，容易看出 $x\in X_x$ 是闭点，因为 $\{x\}\cap X_x=\{x\}$。

第 1 部分现在由第 2、3 部分得到。

下面进入本课程中最重要的定义之一，因为它用于定义概形，而概形实际上是本课程中最重要的定义。

**定义 6.8**：

1. 带环空间是一个二元组 $(X,\mathcal O_X)$，其中 $X$ 是拓扑空间，$\mathcal O_X$ 是一个环层；
2. 局部环空间是一个带环空间 $(X,\mathcal O_X)$，使得对所有 $x\in X$，$x$ 处的茎 $\mathcal O_{X,x}$ 都是局部环；
3. 如果 $A$ 是一个环，则 $\operatorname{Spec}A$ 是局部环空间

   $$
   (\operatorname{Spec}A,\mathcal O_{\operatorname{Spec}A})。
   $$

我们的梦想是得到一个从环的逆范畴到局部环空间范畴的满忠实函子；为此，需要定义带环空间的态射。

**定义 6.9**：设 $(X,\mathcal O_X)$ 与 $(Y,\mathcal O_Y)$ 是带环空间。带环空间的一个映射，是底层拓扑空间之间的连续映射 $f:X\to Y$，以及对于所有开集 $U\subseteq X$、$V\subseteq Y$ 且 $f(U)\subseteq V$ 给出的映射

$$
f^{\#}_{V\to U}:\mathcal O_Y(V)\longrightarrow\mathcal O_X(U)，
$$

使得对于开集包含 $U'\subseteq U\subseteq X$ 与 $V'\subseteq V\subseteq Y$，并且 $f(U')\subseteq V'$、$f(U)\subseteq V$，有如下交换图表：

```tikz {embedFontCss=true}
\begin{tikzcd}
\mathcal O_Y(V) \arrow[r,"f^{\#}_{V\to U}"] \arrow[d,"\operatorname{res}^{V}_{V'}"'] & \mathcal O_X(U) \arrow[d,"\operatorname{res}^{U}_{U'}"] \\
\mathcal O_Y(V') \arrow[r,"f^{\#}_{V'\to U'}"'] & \mathcal O_X(U')
\end{tikzcd}
```

直观地说，我们把 $V$ 上的函数 $g$ 送到 $U$ 上的函数 $g\circ f$，其中 $f:X\to Y$ 是连续映射。如果开始讨论流形与光滑函数层，这个映射就是前复合。

**定义 6.10**：设 $f:X\to Y$ 是拓扑空间的连续映射，$\mathcal F$ 是 $X$ 上的预层，$\mathcal G$ 是 $Y$ 上的预层。

1. 推前 $f_*\mathcal F$ 是 $Y$ 上的预层，定义为对 $V\in\operatorname{Ouv}(Y)$，

   $$
   (f_*\mathcal F)(V)=\mathcal F(f^{-1}(V))；
   $$

2. 拉回 $f^+\mathcal G$ 是 $X$ 上的预层，定义为对开集 $U\subseteq X$，

   $$
   (f^+\mathcal G)(U)=\mathop{\operatorname{colim}}_{f(U)\subseteq V,\,V\in\operatorname{Ouv}(Y)}\mathcal G(V)。
   $$

注意，定义第 2 部分中的余极限是滤过的：如果 $V,V'$ 都包含 $f(U)$，那么 $V\cap V'$ 仍包含 $f(U)$，并且显然包含于 $V$ 与 $V'$ 中。

**命题 6.11**：在上一个定义的情形下，有如下自然对应：

$$
\operatorname{PreSh}(X)(f^+\mathcal G,\mathcal F)\cong\operatorname{PreSh}(Y)(\mathcal G,f_*\mathcal F)。
$$

我们称 $f^+$ 是 $f_*$ 的左伴随，而 $f_*$ 是其右伴随。

*证明*：为了证明这一点，需要对每个 $\mathcal F\in\operatorname{PreSh}(X)$ 与 $\mathcal G\in\operatorname{PreSh}(Y)$ 构造同构

$$
\Phi:\operatorname{PreSh}(X)(f^+\mathcal G,\mathcal F)\longrightarrow\operatorname{PreSh}(Y)(\mathcal G,f_*\mathcal F)，
$$

并且它关于 $\mathcal F$ 与 $\mathcal G$ 自然。这在 Görtz–Wedhorn，[2，备注 2.26，第 53–54 页]中完成。

回忆，函子对构成伴随对这一事实能给出许多信息，例如左伴随保持所有余极限，右伴随保持所有极限，等等。

**命题 6.12**：对 $x\in X$，有自然识别

$$
(f^+\mathcal G)_x\cong\mathcal G_{f(x)}。
$$

带有自然识别时，我们经常把它记成等式，尽管严格来说它只是差一个唯一的自然同构的自然同构。

*证明*：这几乎直接来自定义。

$$
(f^+\mathcal G)_x
=\mathop{\operatorname{colim}}_{U\ni x}(f^+\mathcal G)(U)
=\mathop{\operatorname{colim}}_{U\ni x}\mathop{\operatorname{colim}}_{V\supseteq f(U)}\mathcal G(V)
\cong\mathop{\operatorname{colim}}_{V\ni f(x)}\mathcal G(V)
=\mathcal G_{f(x)}。
$$

上面的同构确实需要一点论证，但不难说明。

**命题 6.13**：设 $f:X\to Y$ 是拓扑空间的连续映射，$\mathcal F$ 是 $X$ 上的层，$\mathcal G$ 是 $Y$ 上的层。

1. $f_*\mathcal F$ 是 $Y$ 上的层；
2. $f^{-1}\mathcal G$ 是 $f^+\mathcal G$ 的层化；
3. 有如下伴随：

   $$
   \operatorname{Sh}(X)(f^{-1}\mathcal G,\mathcal F)\cong\operatorname{Sh}(Y)(\mathcal G,f_*\mathcal F)；
   $$

4. 对所有 $x\in X$，有

   $$
   (f^{-1}\mathcal G)_x=\mathcal G_{f(x)}。
   $$

*证明*：设 $V=\bigcup_{i\in I}V_i$ 是 $Y$ 中 $V$ 的一个开覆盖，则

$$
U=f^{-1}(V)=\bigcup_{i\in I}U_i，\qquad U_i=f^{-1}(V_i)。
$$

这意味着

$$
(f_*\mathcal F)(V)=\mathcal F(f^{-1}(V))=\mathcal F(U)，
$$

以及

$$
(f_*\mathcal F)(V_i)=\mathcal F(f^{-1}(V_i))=\mathcal F(U_i)。
$$

因此 $f_*\mathcal F$ 的层条件直接来自 $\mathcal F$ 的层条件。这证明了第 1 部分；第 2 部分实际上是一个藏在定义中的事实，而非需要证明的命题的一部分。第 3 部分来自层化的泛性质与我们已有的伴随：

$$
\begin{aligned}
\operatorname{Sh}(X)(f^{-1}\mathcal G,\mathcal F)
&\cong\operatorname{PreSh}(X)(f^+\mathcal G,\mathcal F)\\
&\cong\operatorname{PreSh}(Y)(\mathcal G,f_*\mathcal F)\\
&\cong\operatorname{Sh}(Y)(\mathcal G,f_*\mathcal F)。
\end{aligned}
$$

最后，第 4 部分来自层化过程保持茎这一事实，再使用命题 6.12 即可。

**推论 6.14**：设 $(X,\mathcal O_X)$ 与 $(Y,\mathcal O_Y)$ 是带环空间，则

$$
\operatorname{Hom}\bigl((X,\mathcal O_X),(Y,\mathcal O_Y)\bigr)
\cong\left\{f:X\to Y\text{ 以及 }f^{\#}:f^{-1}\mathcal O_Y\to\mathcal O_X\right\}
\cong\left\{f:X\to Y\text{ 以及 }f^{\flat}:\mathcal O_Y\to f_*\mathcal O_X\right\}。
$$

*证明*：直接来自上一个命题的形式主义。

**定义 6.15**：设 $\varphi:B\to A$ 是环映射，令 $X=\operatorname{Spec}A$、$Y=\operatorname{Spec}B$。则

$$
\operatorname{Spec}\varphi:(X,\mathcal O_X)\longrightarrow(Y,\mathcal O_Y)
$$

是一个带环空间的态射：它在拓扑空间层面由

$$
\operatorname{Spec}\varphi:X\to Y
$$

给出，在层层面由

$$
(\operatorname{Spec}\varphi)^{\flat}:\mathcal O_Y\longrightarrow(\operatorname{Spec}\varphi)_*\mathcal O_X
$$

给出。对所有 $s\in B$，在主开集基上，它由自然映射给出：

$$
\begin{aligned}
\mathcal O_Y(D(s))&=B[s^{-1}]\\
&\xrightarrow{\ \varphi[s^{-1}]\ }A[\varphi(s)^{-1}]\\
&=\mathcal O_X\bigl((\operatorname{Spec}\varphi)^{-1}(D(s))\bigr)
=\mathcal O_X(D(\varphi(s)))。
\end{aligned}
$$

**备注 6.16（警告！）**：从环范畴到带环空间范畴的函子目前还不是满忠实的，因为仿射概形（目前只把它们看作带环空间）之间存在一些并非由环映射诱导的映射。

**例 6.17**：取一个素数 $p$，则存在带环空间的态射

$$
f_p:(\operatorname{Spec}\mathbb Q,\mathcal O_{\operatorname{Spec}\mathbb Q})\longrightarrow(\operatorname{Spec}\mathbb Z,\mathcal O_{\operatorname{Spec}\mathbb Z})，
$$

它将唯一的点 $\operatorname{Spec}\mathbb Q=\{*\}$ 送到 $\operatorname{Spec}\mathbb Z$ 中的 $p$。事实上，取

$$
f_p^{\#}:f_p^{-1}\mathcal O_{\operatorname{Spec}\mathbb Z}\longrightarrow\mathcal O_{\operatorname{Spec}\mathbb Q}
$$

为自然映射即可；但这个态射并非来自环映射 $\mathbb Z\to\mathbb Q$。

我们需要限制态射的集合，需要某个条件把 $X$ 的几何与 $\mathcal O_X$ 的代数联系起来。

**定义 6.18**：局部环空间 $(X,\mathcal O_X)\to(Y,\mathcal O_Y)$ 的一个态射，是带环空间态射中的一族映射 $f:X\to Y$ 与 $f^{\#}:f^{-1}\mathcal O_Y\to\mathcal O_X$，使得对所有 $x\in X$，局部环的映射

$$
f_x^{\#}:\mathcal O_{Y,f(x)}=(f^{-1}\mathcal O_Y)_x\longrightarrow\mathcal O_{X,x}
$$

是局部映射。

经过将近 12 小时的课程与 3 份作业，我们来到了本课程（以及今后代数几何生涯）中将要使用的主要定义。

**定义 6.19**：仿射概形是一个局部环空间 $(X,\mathcal O_X)$，使得对某个环 $A$，有

$$
(X,\mathcal O_X)\cong(\operatorname{Spec}A,\mathcal O_{\operatorname{Spec}A})。
$$

仿射概形的态射恰好是局部环空间的态射。概形是一个局部环空间 $(X,\mathcal O_X)$，使得存在一个开覆盖

$$
X=\bigcup_{i\in I}U_i，
$$

其中每个 $(U_i,\mathcal O_X|_{U_i})$ 都同构于一个仿射概形。概形的态射就是局部环空间的态射。

**备注 6.20**：如果 $\varphi:B\to A$ 是一个环映射，则

$$
\operatorname{Spec}\varphi:(\operatorname{Spec}A,\mathcal O_{\operatorname{Spec}A})
\longrightarrow(\operatorname{Spec}B,\mathcal O_{\operatorname{Spec}B})
$$

是局部环空间的态射。对所有 $x\in\operatorname{Spec}A$，令 $\mathfrak p\subseteq A$，并令

$$
\varphi^{-1}(\mathfrak p)=\mathfrak q\subseteq B，
$$

则有

$$
(\operatorname{Spec}\varphi)_x^{\#}:\mathcal O_{Y,f(x)}=B_{\mathfrak q}\longrightarrow A_{\mathfrak p}=\mathcal O_{X,x}
$$

是局部映射。在谱空间层面有

$$
x\longmapsto y=\varphi^{-1}(\mathfrak p)\in\operatorname{Spec}B，
$$

在局部化的谱空间上，这给出映射

$$
\operatorname{Spec}A_{\mathfrak p}=X_x\longrightarrow Y_y=\operatorname{Spec}B_{\mathfrak q}。
$$

现在，我们已经拥有了自从构造推论 1.15 以来一直梦想的一切。

**定理 6.21**：将环 $A$ 送到

$$
(\operatorname{Spec}A,\mathcal O_{\operatorname{Spec}A})
$$

的逆变函子，是从环范畴到仿射概形范畴的范畴等价。
