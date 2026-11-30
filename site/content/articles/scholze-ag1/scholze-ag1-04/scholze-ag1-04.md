---
title: "代数几何 I 4：谱上的自然层"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag1-04
category: mathematics/algebraic-geometry/scholze-ag1
order: 4
---

# 4. $\operatorname{Spec}A$ 上的自然层（2016-10-27）

今天我们将在某种一般性下研究层与预层，然后注意到我们已经在 $\operatorname{Spec}A$ 上使用了一个层；这个层与空间 $\operatorname{Spec}A$ 一起将定义一个仿射概形。

**定义 4.1**：设 $X$ 是某个拓扑空间。

1. 范畴 $\operatorname{Ouv}$ 的对象是 $X$ 的开子集，态射是包含映射。这来自法语单词 *ouvert*，意思是“开”。
2. $X$ 上取值于 $\mathcal C$ 的一个预层（通常 $\mathcal C$ 是 $\operatorname{Sets}$、环、群、代数、模等）是一个函子

   $$
   \mathcal F:\operatorname{Ouv}^{\mathrm{op}}\longrightarrow\mathcal C。
   $$

   称 $\mathcal F(U)$ 中的元素为 $\mathcal F$ 在 $U$ 上的截面；对 $V\subseteq U$，映射

   $$
   \mathcal F(i):\mathcal F(U)\longrightarrow\mathcal F(V)
   $$

   称为限制映射，记为 $\operatorname{res}^{U}_{V}$。

预层有许多基本例子。

**例 4.2**：令 $\mathcal F=\mathcal C^0$，它把一个开集 $U$ 送到

$$
\mathcal C^0(U,\mathbb R)，
$$

即从 $U\to\mathbb R$ 的连续映射组成的集合。我们可以赋予 $\mathcal C^0(U,\mathbb R)$ 一个环结构，于是 $\mathcal C^0$ 是从 $\operatorname{Ouv}(X)$ 到环范畴、甚至到 $\mathbb R$-代数范畴的一个预层。限制映射只需将连续映射 $f:U\to\mathbb R$ 限制到开子空间 $V\subseteq U$ 上：

$$
f|_V:V\to\mathbb R。
$$

如果 $X$ 是一个光滑流形，我们还可以考察另一个预层，它将 $U$ 送到 $\mathcal C^\infty(U,\mathbb R)$，即从 $U\to\mathbb R$ 的光滑映射组成的环，限制映射仍然相同。

**定义 4.3**：设 $\mathcal F$ 是 $X$ 上的一个预层。如果对所有 $U\in\operatorname{Ouv}$ 以及所有开覆盖 $U=\bigcup_{\alpha\in I}U_\alpha$，$\mathcal F(U)$ 都是以下图表的极限（以下两个映射的等化子），则称 $\mathcal F$ 是 $X$ 上的层：

```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=9em]
\displaystyle\prod_{\alpha\in I}\mathcal F(U_\alpha)
\arrow[r,shift left=1.1ex,"\operatorname{res}^{U_\alpha}_{U_\alpha\cap U_\beta}"]
\arrow[r,shift right=1.1ex,"\operatorname{res}^{U_\beta}_{U_\alpha\cap U_\beta}"']
& \displaystyle\prod_{\alpha,\beta\in I}\mathcal F(U_\alpha\cap U_\beta)
\end{tikzcd}
```

回忆，在集合范畴中，两个映射 $f,g:X\to Y$ 的等化子就是所有满足 $f(x)=g(x)$ 的 $x\in X$ 组成的集合。我们可以如下重述层条件。预层 $\mathcal F$ 是层，当且仅当给定任意开子集 $U\subseteq X$ 与开覆盖 $U=\bigcup_{\alpha\in I}U_\alpha$，有：

1. 若 $s,t\in\mathcal F(U)$，并且对所有 $\alpha\in I$ 都有 $s|_{U_\alpha}=t|_{U_\alpha}$，则 $s=t$ 在 $\mathcal F(U)$ 中成立；
2. 若 $s_\alpha\in\mathcal F(U_\alpha)$ 是一族截面，并且它们限制到交集 $U_\alpha\cap U_\beta$ 后彼此相同，则存在 $s\in\mathcal F(U)$，其在每个开子集 $U_\alpha\subseteq U$ 上的限制都是 $s_\alpha$。

如果一个预层只满足上面的第 1 部分，则称其为分离预层。

**例 4.4**：再次令 $\mathcal F=\mathcal C^0$，现在证明 $\mathcal C^0$ 确实是一个层。设 $s,t:U\to\mathbb R$，如果 $s$ 与 $t$ 在 $U$ 的一个覆盖中的每个开子集上相同，则 $s,t$ 必然在整个 $U$ 上相同。取 $x\in U$，则存在包含 $x$ 的 $U_\alpha$，并且

$$
s(x)=s|_{U_\alpha}(x)=t|_{U_\alpha}(x)=t(x)，
$$

所以 $s=t$ 在 $\mathcal C^0(U,\mathbb R)$ 中成立。因此 $\mathcal C^0$ 至少是一个分离预层。

现在令 $U_\alpha$ 是 $U$ 的一个开覆盖，令 $s_\alpha$ 是一族连续映射 $s_\alpha:U_\alpha\to\mathbb R$，并且它们在交集上相同。于是可以定义一个连续映射 $s:U\to\mathbb R$：对 $x\in U$，取一个包含 $x$ 的 $U_\alpha$，并令 $s(x)=s_\alpha(x)$。这个定义与所选的 $U_\alpha$ 无关，因为所有 $s_\alpha$ 在交集上都相同；利用这一性质以及所有 $s_\alpha$ 的连续性，很容易证明 $s$ 是连续的。

下面给出一个简短的命题，它会使我们认真思考一些术语。

**命题 4.5**：若 $\mathcal F$ 是一个层，则 $\mathcal F(\varnothing)=*$ 是单点（单点集、平凡群、平凡环等）。

*证明*：记住，这个证明有点笨拙。取 $U=\varnothing$，于是可以用所有开集 $U_i$ 来覆盖 $U$，其中指标集为 $I=\varnothing$。层条件给出

$$
\mathcal F(\varnothing)=\operatorname{eq}\left(\prod_{\varnothing}*\rightrightarrows\prod_{\varnothing}*\right)。
$$

这看起来或许有点傻，但空积是一个单点，因此我们只是在取一个从单点到单点的唯一映射与其自身的等化子，而它本身就是一个单点。所以 $\mathcal F(\varnothing)=*$。

几何的力量在于，我们喜欢先局部地解决问题，再利用层或类似的对象将这些局部解提升为整体解。这正是 Grothendieck 引入代数几何的内容（他最初是一名分析学家/几何学家），也是他发展概形理论时所做的事情。

现在的问题是，我们有 $\mathcal O_{\operatorname{Spec}A}$，但它目前只在形如 $D(f)$（其中 $f\in A$）的主开子集上定义。我们希望它是一个层，但目前它甚至还不是一个预层！

**定义 4.6**：设 $X$ 是一个拓扑空间，$\mathcal B$ 是 $X$ 的一个基（关于有限交封闭），将 $\mathcal B$ 看作 $\operatorname{Ouv}(X)$ 的满子范畴。

1. $\mathcal B$ 上的预层 $\mathcal F$ 是一个从 $\mathcal B^{\mathrm{op}}$ 到 $\mathcal C$ 的函子；
2. $\mathcal B$ 上的预层是一个层，是指它对所有 $U\in\mathcal B$ 以及由同一个基中的元素组成的 $U$ 的任意开覆盖，都满足层条件。

**引理 4.7**：设 $X$ 是一个空间，$\mathcal B$ 是该空间的一个关于交封闭的基。把 $X$ 上的层限制到 $\mathcal B$ 上的函子，是从 $X$ 上的层范畴到 $\mathcal B$ 上的层范畴的一个范畴等价。

这个函子的逆函子把 $\mathcal B$ 上的一个层（比如 $\mathcal G$）取为 $X$ 上的层，它在 $U\in\operatorname{Ouv}(X)$ 处的取值为所有满足 $V\subseteq U$ 且 $V\in\mathcal B$ 的 $\mathcal G(V)$ 的逆极限：

$$
\mathcal G(U)=\varprojlim_{V\subseteq U,\,V\in\mathcal B}\mathcal G(V)。
$$

*证明*：见习题单 3 的问题 2。

**定理 4.8**：设 $A$ 是一个环，令 $\operatorname{Spec}A$ 的基 $\mathcal B$ 由主开子集组成，则 $\mathcal O_{\operatorname{Spec}A}$ 是 $\mathcal B$ 上的一个层。

利用引理 4.7，我们得到 $\operatorname{Spec}A$ 上的一个环层；在主开子集 $D(f)$ 上，它就是

$$
\mathcal O_{\operatorname{Spec}A}(D(f))=\mathcal O(D(f))=A[f^{-1}]。
$$

*证明*：设

$$
U=D(f)=\bigcup_{i\in I}U_i，\qquad U_i=D(f_i)
$$

其中所有集合都在 $\operatorname{Spec}A$ 中。我们需要证明 $A[f^{-1}]$ 是以下两个映射的等化子：

$$
\prod_{i\in I}A[f_i^{-1}]ightrightarrows\prod_{i,j\in I}A[(f_if_j)^{-1}]，
$$

其中一个映射将 $A[f_i^{-1}]$ 在 $f_j$ 处局部化，另一个将 $A[f_j^{-1}]$ 在 $f_i$ 处局部化。这个问题现在纯粹属于交换代数。不过，我们可以先作一些约化。

1. 可以将 $A[f^{-1}]$ 替换为 $A$，并将 $U$ 替换为 $X$，因为 $U$ 是某个环的谱；
2. 由于 $X$ 是拟紧的，存在 $J\subseteq I$，使 $J$ 是有限集，因此可以假设 $I$ 是有限集。这一步约化要形式化地写出，还需要多做一点工作。

所以假设 $f=1$ 且 $I$ 有限。为了证明

$$
A\longrightarrow\prod_iA[f_i^{-1}]
$$

是单射，设 $a\in A$ 在对所有 $i\in I$ 的 $A[f_i^{-1}]$ 中都映到零。根据这些局部化环中的相等关系的定义，对每个 $i$ 都存在 $n\geq1$，使

$$
f_i^na=0。
$$

由于 $I$ 有限，可以选取与 $i$ 无关的同一个 $n$。于是

$$
V(\{f_i^n\}_{i\in I})=\bigcap_{i\in I}V(f_i)=\varnothing，
$$

因为 $X=\bigcup_iD(f_i)$。因此 $\{f_i^n\}_{i\in I}$ 必须在 $A$ 中生成单位理想，于是存在 $g_i\in A$，使

$$
1=\sum_{i\in I}g_if_i^n。
$$

两边乘以 $a$，得到

$$
a=\sum_{i\in I}g_if_i^na=0，
$$

因此映射是单射。

现在取 $s_i\in A[f_i^{-1}]$，使得在 $A[(f_if_j)^{-1}]$ 中有 $s_i=s_j$。写成

$$
s_i=\frac{a_i}{f_i^n}，
$$

其中再次利用 $I$ 有限，可以选取与 $i$ 无关的 $n$。$s_i=s_j\in A[(f_if_j)^{-1}]$ 这一事实给出 $A$ 中的等式

$$
(f_if_j)^m(f_j^na_i-f_i^na_j)=0。
$$

整理这个等式，具体地，将 $f_i^ma_i$ 替换为 $a_i$，将 $n+m$ 替换为 $n$，得到

$$
f_j^na_i=f_i^na_j。\tag{4.9}
$$

根据与上面相同的理由，$\{f_i^n\}_{i\in I}$ 生成单位理想，因此存在 $g_i\in A$（一个“单位分解”），使

$$
1=\sum_{i\in I}g_if_i^n。
$$

令 $s\in A$ 为

$$
s=\sum_{i\in I}g_ia_i。
$$

那么对于任意 $j\in I$，有

$$
\begin{aligned}
f_j^ns
&=\sum_{i\in I}g_if_j^na_i
=\sum_{i\in I}g_if_i^na_j
=\left(\sum_{i\in I}g_if_i^n\right)a_j
=a_j，
\end{aligned}
$$

其中第二个等号来自公式 (4.9)。这说明 $s\mapsto a_j/f_j^n=s_j$ 在 $A[f_j^{-1}]$ 中成立。

现在有一个讲座中的讨论：按照目前的定义，$\mathcal O_{\operatorname{Spec}A}$ 是否不同于对某个子集 $S\subseteq A$ 定义 $\mathcal F(D(S))=A[S^{-1}]$？显然，这两个定义在主开子集 $D(f)$（其中 $f\in A$）上相同，但一般来说它们并不相同。

**例 4.10**：令

$$
A=k[X,Y,Z]/(XZ,YZ,Z^2)。
$$

则有商映射

$$
A\longrightarrow A_{\mathrm{red}}=k[X,Y]，
$$

其中 $A_{\mathrm{red}}$ 是 $A$ 的约化环。一般事实告诉我们，$\operatorname{Spec}A\cong\operatorname{Spec}A_{\mathrm{red}}$。取

$$
U=\operatorname{Spec}A\setminus\{\mathfrak p\}，
$$

其中 $\mathfrak p=(0,0)\in\operatorname{Spec}A\cong\operatorname{Spec}A_{\mathrm{red}}$，则

$$
\mathcal O_{\operatorname{Spec}A}(U)=\mathcal O_{\operatorname{Spec}A_{\mathrm{red}}}(U)，
$$

这一点可以由分解 $U=D(X)\cup D(Y)$ 看出。注意，$D(X)$ 与 $D(Y)$ 还必然说明这里 $Z=0$，因为在 $A$ 中有 $XZ=0$ 与 $YZ=0$。这里唯一的差别是，$\operatorname{Spec}A$ 有一个稍微“更厚”的原点（无论这目前意味着什么）。另一方面，我们还有

$$
\mathcal F_{\operatorname{Spec}A}(U)=A\ne A_{\mathrm{red}}=\mathcal F_{\operatorname{Spec}A_{\mathrm{red}}}(U)。
$$

这个失败反映出

$$
\mathcal F_{\operatorname{Spec}A}\ne\mathcal O_{\operatorname{Spec}A}，
$$

但确实有

$$
\mathcal F_{\operatorname{Spec}A_{\mathrm{red}}}=\mathcal O_{\operatorname{Spec}A_{\mathrm{red}}}。
$$

当然，在这个例子中我们略去了许多计算，不过这些内容稍后会出现。

**例 4.11**：另一种情形是，取一个环 $A$ 以及 $f,g\in A$，考察 $D(f)\cup D(g)$；这就是当 $S=\{f,g\}$ 时的 $D(S)$。假设

$$
D(f)\cap V(g)\ne\varnothing，
$$

则

$$
\mathcal O_X(D(S))\ne A[S^{-1}]，
$$

因为 $g\in\mathcal O_X(D(S))$ 不是可逆元（$V(g)\cap D(S)\ne\varnothing$），但 $g$ 在 $A[S^{-1}]$ 中是可逆的。
