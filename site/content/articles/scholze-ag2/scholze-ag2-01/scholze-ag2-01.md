---
title: "代数几何 II 1：课程概览"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-01
category: mathematics/algebraic-geometry/scholze-ag2
order: 1
---

# 1. 课程概览（2017-04-20）

回忆，代数几何研究局部由多项式方程组的解集定义的几何对象：
$$
p_1(x_1,\ldots,x_n)=\cdots=p_m(x_1,\ldots,x_n)=0，
$$
其中方程在某个域 $k$ 上定义。其代数信息编码在 $k$-代数
$$
A=k[x_1,\ldots,x_n]/(p_1,\ldots,p_m)
$$
中，而几何上则编码为仿射概形 $\operatorname{Spec}A$：它由 $A$ 的所有素理想组成，带有 Zariski 拓扑以及其上的一个 $k$-代数层。把这些仿射概形粘合起来，就得到一般概形（这里首先只考虑域 $k$ 上有限型的概形）。本学期将讨论两个主要主题：

1. 概形的族，以及平坦性和光滑性的概念；
2. （拟凝聚）层的上同调。

本讲次只预览这两个主题。

## I. 概形的族

**定义 1.1**：以基概形 $S$ 为参数的概形族是一个态射
$$
f:X\longrightarrow S。
$$
直观上，对每个点 $s\in S$，都有一个概形 $\operatorname{Spec}k(s)$ 及一个嵌入 $\operatorname{Spec}k(s)\hookrightarrow S$。于是可以把 $f$ 在 $s$ 处的纤维定义为拉回
$$
X_s:=X\times_S\operatorname{Spec}k(s)，
$$
它是一个在 $k(s)$ 上的概形。这样，我们就把态射 $f:X\to S$ 转换成了以 $s\in S$ 为参数的 $k(s)$-概形族。但这个过程会遗忘一部分信息，因此知道态射本身仍然很重要。不过，这个定义在如此一般的情形下几乎没有用，下面这个平凡例子说明了这一点。

**例 1.2**：取一个概形 $S$，任意选取一族概形 $X(s)$，其中每个 $X(s)$ 都是定义在 $k(s)$ 上的概形，且不对它们之间作任何相容性要求。令
$$
X=\coprod_{s\in S}X(s)，
$$
并取映射
$$
f:X=\coprod_{s\in S}X(s)\longrightarrow
\coprod_{s\in S}\operatorname{Spec}k(s)\longrightarrow S。
$$
对 $s'\in S$，有
$$
X_{s'}=X\times_S\operatorname{Spec}k(s')
=\coprod_{s\in S}X(s)\times_S\operatorname{Spec}k(s')
=X(s')，
$$
因为只有在 $s=s'$ 时纤维积 $X(s)\times_S\operatorname{Spec}k(s')$ 才非空。这是一个无意义的概形族：在每个点 $s\in S$ 上的纤维 $X_s=X(s)$ 之间不必有任何关系。

我们需要找到某个条件来表达“连续的概形族”这一思想。这将引出平坦性和光滑性的概念。

**回忆 1.3**：设 $A$ 是一个环，$M$ 是一个 $A$-模。则有一个从 $A$-模范畴到自身的函子 $-\otimes_A M$。这个函子总是右正合的，因此若
$$
0\longrightarrow N'\longrightarrow N\longrightarrow N''\longrightarrow0
$$
是 $A$-模的正合列，则
$$
N'\otimes_A M\longrightarrow N\otimes_A M\longrightarrow N''\otimes_A M\longrightarrow0
$$
仍然是 $A$-模的正合列。然而，映射 $N'\otimes_A M\to N\otimes_A M$ 可能不是单射。

**定义 1.4**：$A$-模 $M$ 称为平坦的，如果函子 $-\otimes_A M$ 是正合的。等价地，只要 $N'\hookrightarrow N$ 是 $A$-模的单射，就有
$$
N'\otimes_A M\hookrightarrow N\otimes_A M
$$
为单射。

**定义 1.5**：概形态射 $f:X\to S$ 称为平坦的，如果对于 $X$ 中的每个仿射开集 $U=\operatorname{Spec}A$，其映射到 $S$ 中的某个仿射开集 $\operatorname{Spec}R$，并且相应的环映射 $R\to A$ 使 $A$ 成为平坦的 $R$-模。

**注 1.6**：这个定义，以及把它解释为连续概形族的良好定义，是 Serre 提出的。不过，要得到关于它的良好几何理解可能比较困难。

**例 1.7（非平坦环映射）**：设 $A$ 是一个局部环，$f\in\mathfrak m_A\subset A$ 是 $A$ 的非零因子。则 $A/fA$ 不是平坦的 $A$-模。更一般地，若 $B$ 是任意非零的 $A/fA$-代数，则 $B$ 不是平坦的 $A$-模。几何上，$\operatorname{Spec}B$ 在 $\operatorname{Spec}A$ 上近似“垂直”地悬挂：在 $V(f)$ 上的纤维非空，但在其他地方的纤维为空。

代数上，$fA\hookrightarrow A$ 是单射，但张量后
$$
fA\otimes_A B\longrightarrow B
$$
不是单射，除非 $fA\otimes_A B=0$，因为它的像包含在 $fB=0$ 中。另一方面，由于 $f$ 是非零因子，有 $fA\cong A$，从而
$$
fA\otimes_A B\cong A\otimes_A B\cong B\ne0。
$$
这说明 $B$ 不平坦。

更一般地，有以下命题。

**命题 1.8**：设 $A$ 是一个环，$M$ 是平坦的 $A$-模。令
$$
Z_M=\{x\in X=\operatorname{Spec}A\mid M\otimes_A k(x)\ne0\}。
$$
则 $Z_M$ 是泛化闭的，即如果 $x\in Z_M$ 且 $x\in\overline{\{y\}}$，那么 $y$ 也属于 $Z_M$。

*证明*：取 $x\in Z_M$ 及 $x$ 的一个泛化点 $y$，分别令相应的素理想为 $\mathfrak p$ 和 $\mathfrak q$。我们需要证明
$$
M\otimes_A k(y)=(M/\mathfrak qM)_{\mathfrak q}\ne0。
$$
可以把 $A$ 换成 $A/\mathfrak q$，把 $M$ 换成 $M/\mathfrak qM=M\otimes_AA/\mathfrak q$；这是可行的，因为平坦性在底变换下保持（见引理 2.7）。于是可以设 $A$ 是一个局部整环，$M$ 是一个非零平坦的 $A$-模。令
$$
K=\operatorname{Frac}A=A_{\mathfrak q}。
$$
包含 $A\hookrightarrow K$ 与 $M$ 在 $A$ 上张量后给出单射
$$
M\hookrightarrow M\otimes_AK=M_{\mathfrak q}。
$$
由于 $M\ne0$，这说明 $M_{\mathfrak q}\ne0$，从而得到所需结论。$\square$

**例 1.9**：若 $A=\mathbb Z$、$M=\mathbb Z/p\mathbb Z$，则
$$
Z_M=\{(p)\}。
$$
但 $\mathbb Z$ 是整环，因此它的泛点 $\eta=(0)$ 不属于 $Z_M$。另一方面，若 $M=\mathbb Q$，则
$$
Z_M=\{\eta\}，
$$
它对泛化封闭。

若 $f:X\to S$ 是平坦态射，则上述定义使“连续概形族”这一说法具有意义。比平坦性更强的是光滑性。我们将看到，一个态射 $f$ 光滑，当且仅当 $f$ 平坦并且对每个 $s\in S$，纤维态射
$$
f_s:X_s\longrightarrow\operatorname{Spec}k(s)
$$
光滑（见定理 6.12）。这说明，只要知道它在一族域上的光滑性，就能判断一个态射是否光滑。

注意，当 $S=\operatorname{Spec}k$ 时，上述所有态射 $f$ 都是平坦的。这在代数上是清楚的，因为域上的所有模都是自由模（向量空间）；在几何上也很清楚，因为 $\operatorname{Spec}k$ 只有一个点。

**例 1.10**：考虑由
$$
y^2=x^3+x^2+t
$$
给出的、以 $t$ 为参数的曲线族，其中底域 $k$ 的特征不为 $2$。不同的 $t$ 参数给出不同的曲线。特别地，当 $t>0$ 时，相应的曲线是光滑的；而当 $t=0$ 时，我们得到一个节点奇点（nodal cubic）。因此，这个曲线族不是光滑的，但由于形变是连续的，它是平坦的。如果从纤维中删去 $t=0$ 以及所有其他产生奇点的点，就得到一个光滑的曲线族。

这里还可以加入其他形容词。紧合平坦态射给出紧致的（可能是奇异的）空间族，而在 $\mathbb C$ 上的紧合光滑态射给出紧致复流形族。随着课程推进，我们还会加入非分歧、étale 等性质。

## II. 层上同调

这套工具将用于证明 Riemann–Roch 定理。

**回忆 1.11**：设 $k$ 是代数闭域，$C$ 是 $k$ 上的射影光滑曲线（等价地说，是紧合正规曲线）。其亏格 $g$ 定义为
$$
g=\dim_k\Gamma(C,\Omega^1_{C/k})，
$$
其中 $\Omega^1_{C/k}$ 是 $C$ 上的典范线丛，定义见文献 [7] 的第 29 讲。

**定理 1.12（Riemann–Roch）**：对 $C$ 上的任意线丛 $L$，有
$$
\dim_k\Gamma(C,L)-\dim_k\Gamma(C,\Omega^1_{C/k}\otimes L^\vee)
=\deg L+1-g。
$$

Riemann–Roch 定理的证明将分为三个主要步骤：

1. 对概形 $X$ 上任意（拟凝聚）层 $F$ 以及 $i\geq0$，定义上同调群 $H^i(X,F)$（即 $X$ 以 $F$ 为系数的第 $i$ 个上同调群），并令 $H^0(X,F)=\Gamma(X,F)$，使得对于层的正合列
   $$
   0\longrightarrow F'\longrightarrow F\longrightarrow F''\longrightarrow0
   $$
   可以得到层上同调的长正合列
   $$
   0\longrightarrow H^0(X,F')\longrightarrow H^0(X,F)\longrightarrow H^0(X,F'')
   \longrightarrow H^1(X,F')\longrightarrow H^1(X,F)\longrightarrow\cdots。
   $$
2. 证明对紧合正规曲线 $C$ 上的任意线丛 $L$，等式
   $$
   \dim_kH^0(C,L)-\dim_kH^1(C,L)=\deg L+1-g
   $$
   成立。同时还必须证明各种有限性性质，例如 $\dim_kH^i(C,L)$ 是有限的；这里关键使用了紧合性。
3. 最后证明，若 $X$ 是域 $k$ 上维数为 $d$ 的紧合光滑概形，$E$ 是 $X$ 上的向量丛，则有同构
   $$
   H^i(X,F)\cong\operatorname{Hom}_k\left(H^{d-i}(X,\Omega^d_{X/k}\otimes F^\vee),k\right)。
   $$
   这称为 Serre 对偶。特别地，当 $X=C$、$d=1$ 时，$H^1(C,F)$ 对偶于
   $$
   H^0(C,\Omega^1_{C/k}\otimes F^\vee)。
   $$

**注 1.13**：若 $E$ 是 $d=\dim X$ 的射影光滑概形 $X/k$ 上的相干层，则可以定义其 Euler 示性数
$$
\chi(X,E)=\sum_{i=1}^{d}(-1)^i\dim_kH^i(X,E)，
$$
其中假设每个 $H^i(X,E)$ 都是有限维的 $k$-向量空间，并且当 $i$ 足够大时 $H^i(X,E)=0$。Hirzebruch 将它表示成关于 $E$ 的 Chern 类的显式公式；Chern 类可以看作线丛次数的高维推广。这称为 Hirzebruch–Riemann–Roch 定理，在波恩的马克斯·普朗克数学研究所入口处就可以看到它。



