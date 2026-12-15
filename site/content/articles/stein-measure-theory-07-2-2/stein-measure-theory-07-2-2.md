---
title: Real Analysis 第七章 2.2 自相似集
date: 2026-10-20T22:30:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 46
---

# 7 Hausdorff 测度与分形

### 2.2 自相似性

Cantor 集 $C$、Sierpinski 三角形 $S$ 和 von Koch 曲线 $K$ 有一个重要的共同性质：每个集合都包含自身的缩小副本。此外，这些例子都是通过反复迭代一个与其尺度密切相关的过程构造出来的。例如，区间 $[0,1/3]$ 包含一个按比例 $1/3$ 缩小的 Cantor 集副本；区间 $[2/3,1]$ 也如此。因此
$$C=C_1\cup C_2,$$
其中 $C_1$ 和 $C_2$ 是 $C$ 的缩小副本。类似地，区间 $[0,1/9]$、$[2/9,3/9]$、$[6/9,7/9]$ 和 $[8/9,1]$ 各包含一个按比例 $1/9$ 缩小的 $C$ 的副本，依此类推。

对于 Sierpinski 三角形，第一代的三个三角形各包含一个按比例 $1/2$ 缩小的 $S$ 的副本。因此
$$S=S_1\cup S_2\cup S_3,$$
其中每个 $S_j$（$j=1,2,3$）都是将原 Sierpinski 三角形缩放并平移所得。更一般地，第 $k$ 代中的每个三角形都是将 $S$ 按比例 $1/2^k$ 缩小得到的副本。

最后，von Koch 曲线初始构造中的每条线段都会产生一个按比例缩小、并且可能经过旋转的 $K$ 的副本。事实上，
$$K=K_1\cup K_2\cup K_3\cup K_4,$$
其中 $K_j$（$j=1,2,3,4$）是将 $K$ 按比例 $1/3$ 缩小，再平移和旋转所得。因此，这些例子都包含自身尺度更小的副本。本节将精确定义由此得到的自相似概念，并证明一个确定这些集合 Hausdorff 维数的定理。

若映射 $S:\mathbb R^d\to\mathbb R^d$ 满足
$$|S(x)-S(y)|=r|x-y|,$$
其中 $r>0$，则称 $S$ 是比例为 $r$ 的相似变换。可以证明，$\mathbb R^d$ 上的每个相似变换都是平移、旋转和比例为 $r$ 的伸缩的复合。（见问题 3。）

给定有限个具有相同比例 $r$ 的相似变换 $S_1,\ldots,S_m$，若集合 $F\subset\mathbb R^d$ 满足
$$F=S_1(F)\cup\cdots\cup S_m(F),$$
则称 $F$ 为自相似集。

下面说明前面各例与此定义的关系。若 $F=C$ 是 Cantor 集，则有两个相似变换
$$S_1(x)=x/3,\qquad S_2(x)=x/3+2/3,$$
其比例均为 $1/3$。因此 $m=2$、$r=1/3$。

若 $F=S$ 是 Sierpinski 三角形，则比例为 $r=1/2$，并有三个相似变换
$$S_1(x)=\frac{x}{2},\qquad S_2(x)=\frac{x}{2}+\alpha,\qquad S_3(x)=\frac{x}{2}+\beta.$$
这里，$\alpha$ 和 $\beta$ 是图 5 左图中标出的点。

若 $F=K$ 是 von Koch 曲线，则
$$S_1(x)=\frac{x}{3},\qquad S_2(x)=\frac{\rho x}{3}+\alpha,\qquad S_3(x)=\frac{\rho^{-1}x}{3}+\beta,\qquad S_4(x)=\frac{x}{3}+\gamma,$$
其中 $\rho$ 是以原点为中心、旋转角为 $\pi/3$ 的旋转。这里有 $m=4$ 个相似变换，其比例为 $r=1/3$。点 $\alpha$、$\beta$ 和 $\gamma$ 标在图 5 右图中。

![Sierpinski 三角形和 von Koch 曲线的相似变换](images/第七章-图5-Sierpinski与vonKoch相似映射.png)

图 5：Sierpinski 三角形和 von Koch 曲线的相似变换。

另一个例子有时称为 Cantor 尘埃 $D$，它是标准 Cantor 集的另一个二维版本。固定 $0<\mu<1/2$，从单位正方形 $Q=[0,1]\times[0,1]$ 开始构造 $D$。第一步，删去除 $Q$ 四角处边长为 $\mu$ 的四个开正方形以外的所有部分，得到由四个正方形组成的并 $D_1$，如图 6 所示。

![Cantor 尘埃的构造](images/第七章-图6-Cantor尘埃构造.png)

图 6：Cantor 尘埃的构造。

接着在 $D_1$ 的每个小正方形中重复这一过程：删去除四角处边长为 $\mu^2$ 的四个正方形以外的所有部分。这样得到由 16 个正方形组成的并 $D_2$。不断重复，就得到紧集列
$$D_1\supset D_2\supset\cdots\supset D_k\supset\cdots,$$
其交集定义了对应于参数 $\mu$ 的 Cantor 尘埃。

这里有四个比例为 $\mu$ 的相似变换：
$$S_1(x)=\mu x,\qquad S_2(x)=\mu x+(0,1-\mu),\qquad S_3(x)=\mu x+(1-\mu,1-\mu),\qquad S_4(x)=\mu x+(1-\mu,0).$$
注意，$D=C_\xi\times C_\xi$，其中 $C_\xi$ 是第一章练习 3 中定义的、每次删去比例为 $\xi$ 的中间开区间所得到的 Cantor 集，且 $\xi=1-2\mu$。

我们首先证明，在相似变换为压缩映射（即其比例满足 $r<1$）的假设下，自相似集确实存在。

**定理 2.9**：设 $S_1,S_2,\ldots,S_m$ 是 $m$ 个相似变换，它们具有相同的比例 $r$，且 $0<r<1$。则存在唯一的非空紧集 $F$，使得
$$F=S_1(F)\cup\cdots\cup S_m(F).$$

本定理的证明本质上是一个不动点论证。我们从一个较大的球 $B$ 出发，反复施行映射 $S_1,\ldots,S_m$。比例 $r<1$ 这一事实足以保证此过程收敛到唯一的集合 $F$，并且 $F$ 具有所需性质。

**引理 2.10**：存在一个闭球 $B$，使得对所有 $j=1,\ldots,m$，都有 $S_j(B)\subset B$。

*证明*：注意，若 $S$ 是比例为 $r$ 的相似变换，则
$$|S(x)|\leq |S(x)-S(0)|+|S(0)|\leq r|x|+|S(0)|.$$
若要求 $|x|\leq R$ 蕴含 $|S(x)|\leq R$，只须选取 $R$ 使得 $rR+|S(0)|\leq R$，即
$$R\geq\frac{|S(0)|}{1-r}.$$
据此，对每个 $S_j$ 都能得到一个以原点为球心的球 $B_j$，使得 $S_j(B_j)\subset B_j$。令 $B$ 为这些 $B_j$ 中半径最大的球，上述论证表明，对所有 $j$ 都有 $S_j(B)\subset B$。

现在，对任意集合 $A$，令 $\widetilde S(A)$ 表示集合
$$\widetilde S(A)=S_1(A)\cup\cdots\cup S_m(A).$$
注意，若 $A\subset A'$，则 $\widetilde S(A)\subset\widetilde S(A')$。还要注意，尽管每个 $S_j$ 都是从 $\mathbb R^d$ 到 $\mathbb R^d$ 的映射，$\widetilde S$ 却不是点映射，而是将 $\mathbb R^d$ 的子集映到子集。

为了利用比例小于 $1$ 的压缩性质，我们引入两个紧集之间的距离。对每个 $\delta>0$ 和集合 $A$，令
$$A_\delta=\{x:d(x,A)<\delta\}.$$
因此 $A_\delta$ 是一个包含 $A$、且在 $\delta$ 尺度上略大的集合。若 $A$ 和 $B$ 是两个紧集，则定义 Hausdorff 距离为
$$\operatorname{dist}(A,B)=\inf\{\delta:B\subset A_\delta\text{ 且 }A\subset B_\delta\}.$$

**引理 2.11**：定义在 $\mathbb R^d$ 的紧子集上的距离函数 $\operatorname{dist}$ 满足：

(i) $\operatorname{dist}(A,B)=0$ 当且仅当 $A=B$。

(ii) $\operatorname{dist}(A,B)=\operatorname{dist}(B,A)$。

(iii) $\operatorname{dist}(A,B)\leq\operatorname{dist}(A,C)+\operatorname{dist}(C,B)$。

若 $S_1,\ldots,S_m$ 是比例为 $r$ 的相似变换，则还满足
$$\text{(iv)}\qquad \operatorname{dist}(\widetilde S(A),\widetilde S(B))\leq r\operatorname{dist}(A,B).$$

本引理的证明很简单，可留给读者完成。

现在利用这两个引理证明定理 2.9。首先取引理 2.10 中的 $B$，并令 $F_k=\widetilde S^k(B)$，其中 $\widetilde S^k$ 表示 $\widetilde S$ 的 $k$ 次迭代，即 $\widetilde S^k=\widetilde S^{k-1}\circ\widetilde S$，且 $\widetilde S^1=\widetilde S$。每个 $F_k$ 都是非空紧集，并且 $F_k\subset F_{k-1}$，因为 $\widetilde S(B)\subset B$。令
$$F=\bigcap_{k=1}^{\infty}F_k.$$
则 $F$ 是紧的、非空的，并且显然 $\widetilde S(F)=F$，因为对 $\bigcap_{k=1}^{\infty}F_k$ 施行 $\widetilde S$，所得集合为 $\bigcap_{k=2}^{\infty}F_k$，而后者也等于 $F$。

证明集合 $F$ 的唯一性如下。设 $G$ 是另一个满足 $\widetilde S(G)=G$ 的紧集。由引理 2.11(iv)，
$$\operatorname{dist}(F,G)\leq r\operatorname{dist}(F,G).$$
由于 $r<1$，这迫使 $\operatorname{dist}(F,G)=0$，故 $F=G$，定理 2.9 得证。

在一个附加的技术条件下，可以计算自相似集 $F$ 的精确 Hausdorff 维数。粗略地说，当 $S_1(F),\ldots,S_m(F)$ 之间没有过多重叠时，这个条件便成立。事实上，若这些集合互不相交，我们便可以断言
$$m_\alpha(F)=\sum_{j=1}^{m}m_\alpha(S_j(F)).$$
又由于每个 $S_j$ 按比例 $r$ 缩放，故 $m_\alpha(S_j(F))=r^\alpha m_\alpha(F)$。于是
$$m_\alpha(F)=mr^\alpha m_\alpha(F).$$
若 $m_\alpha(F)$ 有限，则必有 $mr^\alpha=1$，从而
$$\alpha=\frac{\log m}{\log(1/r)}.$$

我们所要求的条件如下。若存在一个有界开集 $O$，使得
$$O\supset S_1(O)\cup\cdots\cup S_m(O),$$
且各 $S_j(O)$ 两两不交，则称相似变换 $S_1,\ldots,S_m$ 满足分离条件。这里并不要求 $O$ 包含 $F$。

**定理 2.12**：设 $S_1,S_2,\ldots,S_m$ 是 $m$ 个满足分离条件的相似变换，其公共比例为 $r$，且 $0<r<1$。则集合 $F$ 的 Hausdorff 维数为 $\log m/\log(1/r)$。

首先观察一些例子。若 $F$ 是 Cantor 集，可取开单位区间 $O$，且我们已经证明其维数为 $\log 2/\log 3$。对于 Sierpinski 三角形，开单位三角形满足要求，故 $\dim S=\log 3/\log 2$。对于 Cantor 尘埃，开单位正方形满足要求，故 $\dim D=\log m/\log\mu^{-1}$。最后，对于 von Koch 曲线，可取图 7 中三角形的内部，得到 $\dim K=\log 4/\log 3$。

![von Koch 相似变换分离条件中的开集](images/第七章-图7-vonKoch相似映射分离开集.png)

图 7：von Koch 相似变换分离条件中的开集。

现在证明定理 2.12。证明将沿用计算 Sierpinski 三角形 Hausdorff 维数时的方法。令 $\alpha=\log m/\log(1/r)$。我们断言 $m_\alpha(F)<\infty$，因此 $\dim F\leq\alpha$。事实上，即使不假设分离条件，这个不等式仍然成立。回忆 $F_k=\widetilde S^k(B)$，而 $\widetilde S^k(B)$ 是 $m^k$ 个直径小于 $cr^k$ 的集合之并（其中 $c=\operatorname{diam}B$）；这些集合分别形如
$$S_{n_1}\circ S_{n_2}\circ\cdots\circ S_{n_k}(B),$$
其中 $1\leq n_i\leq m$（$1\leq i\leq k$）。因此，若 $cr^k\leq\delta$，则
$$H_\alpha^\delta(F)\leq\sum_{n_1,\ldots,n_k}\bigl(\operatorname{diam}S_{n_1}\circ\cdots\circ S_{n_k}(B)\bigr)^\alpha\leq c'm^kr^{\alpha k}\leq c',$$
因为由 $\alpha=\log m/\log(1/r)$ 可知 $mr^\alpha=1$。由于 $c'$ 与 $\delta$ 无关，故 $m_\alpha(F)\leq c'$。

为了证明 $m_\alpha(F)>0$，现在使用分离条件。我们将平行于先前计算 Sierpinski 三角形 Hausdorff 维数时的论证。

固定 $F$ 中一点 $x$。将第 $k$ 代的“顶点”定义为 $F$ 中如下的 $m^k$ 个点：
$$S_{n_1}\circ\cdots\circ S_{n_k}(x),$$
其中 $1\leq n_1\leq m,\ldots,1\leq n_k\leq m$。每个顶点以 $(n_1,\ldots,n_k)$ 为标记。顶点未必互不相同，因此按重数计数。

类似地，将第 $k$ 代的“开集”定义为如下的 $m^k$ 个集合：
$$S_{n_1}\circ\cdots\circ S_{n_k}(O),$$
其中 $1\leq n_1\leq m,\ldots,1\leq n_k\leq m$，而 $O$ 固定为满足分离条件的开集。这些开集也以多重指标 $(n_1,n_2,\ldots,n_k)$ 标记，其中 $1\leq n_j\leq m$、$1\leq j\leq k$。

第 $k$ 代的开集两两不交，因为第一代的开集两两不交。此外，若 $k\geq\ell$，则第 $\ell$ 代的每个开集包含 $m^{k-\ell}$ 个第 $k$ 代开集。

设 $v$ 是第 $k$ 代的一个顶点，令 $O(v)$ 表示与 $v$ 对应的第 $k$ 代开集，也就是说，$v$ 和 $O(v)$ 带有相同的标记 $(n_1,n_2,\ldots,n_k)$。由于 $x$ 到原开集 $O$ 的距离固定，且 $O$ 的直径有限，可得：

(a) $d(v,O(v))\leq cr^k$。

(b) $c'r^k\leq\operatorname{diam}O(v)\leq cr^k$。

如同 Sierpinski 三角形的情形，只须证明：若 $\mathcal B=\{B_j\}_{j=1}^{N}$ 是一族有限个直径小于 $\delta$ 的球，且其并覆盖 $F$，则
$$\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq c>0.$$
设有这样一个球覆盖，并选取 $k$ 使得
$$r^k\leq\min_{1\leq j\leq N}\operatorname{diam}B_j<r^{k-1}.$$

**引理 2.13**：设覆盖族 $\mathcal B$ 中的球 $B$ 满足，对某个 $\ell\leq k$，
$$r^\ell\leq\operatorname{diam}B<r^{\ell-1}.$$
则 $B$ 至多包含 $cm^{k-\ell}$ 个第 $k$ 代顶点。

*证明*：若第 $k$ 代的一个顶点 $v$ 属于 $B$，并且 $O(v)$ 是对应的开集，则由上面的性质 (a)、(b)，对 $B$ 作某个固定倍数的扩张所得的球 $B^*$ 满足 $O(v)\subset B^*$，且 $B^*$ 也包含一个包含 $O(v)$ 的第 $\ell$ 代开集。由于 $B^*$ 的体积为 $cr^{d\ell}$，而第 $\ell$ 代每个开集的体积都与 $r^{d\ell}$ 可比较（由性质 (b)），$B^*$ 至多包含 $c$ 个第 $\ell$ 代开集。因此，$B^*$ 至多包含 $cm^{k-\ell}$ 个第 $k$ 代开集。于是 $B$ 至多包含 $cm^{k-\ell}$ 个第 $k$ 代顶点，引理得证。

最后，令 $N_\ell$ 表示 $\mathcal B$ 中满足
$$r^\ell\leq\operatorname{diam}B_j\leq r^{\ell-1}$$
的球的个数。由引理可知，球族 $\mathcal B$ 所能覆盖的第 $k$ 代顶点总数至多为 $c\sum_\ell N_\ell m^{k-\ell}$。由于第 $k$ 代的全部 $m^k$ 个顶点都属于 $F$，必有
$$c\sum_\ell N_\ell m^{k-\ell}\geq m^k,$$
因此
$$\sum_\ell N_\ell m^{-\ell}\geq c.$$
由 $\alpha$ 的定义，$r^{\ell\alpha}=m^{-\ell}$，故
$$\sum_{j=1}^{N}(\operatorname{diam}B_j)^\alpha\geq\sum_\ell N_\ell r^{\ell\alpha}\geq c,$$
定理 2.12 得证。
