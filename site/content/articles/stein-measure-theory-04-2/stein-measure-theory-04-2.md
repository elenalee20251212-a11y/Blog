---
title: Real Analysis 第四章 2 Hilbert 空间
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 19
---

# 4 Hilbert 空间：导论

## 2 Hilbert 空间

若集合 $\mathcal H$ 满足下列性质，则称它为 Hilbert 空间：

(i) $\mathcal H$ 是域 $\mathbb C$（或 $\mathbb R$）上的向量空间。<sup>2</sup>

(ii) $\mathcal H$ 带有内积 $(\cdot,\cdot)$，并满足：

　• 对每个固定的 $g\in\mathcal H$，映射 $f\mapsto(f,g)$ 在 $\mathcal H$ 上线性；

　• $(f,g)=\overline{(g,f)}$；

　• 对所有 $f\in\mathcal H$，$(f,f)\ge0$。

令 $\|f\|=(f,f)^{1/2}$。

(iii) $\|f\|=0$ 当且仅当 $f=0$。

<sup>2</sup> 此处我们同时考虑两种情形，即标量域可以是 $\mathbb C$ 或 $\mathbb R$。

不过，在许多应用中，例如 Fourier 分析，主要处理复 Hilbert 空间。

(iv) Cauchy–Schwarz 不等式与三角不等式成立：
$$
|(f,g)|\le\|f\|\,\|g\|,\qquad \|f+g\|\le\|f\|+\|g\|.
$$
对所有 $f,g\in\mathcal H$ 均成立。

(v) $\mathcal H$ 关于度量 $d(f,g)=\|f-g\|$ 完备。

(vi) $\mathcal H$ 可分。

关于 Hilbert 空间的定义有两点说明。首先，(iv) 中的 Cauchy–Schwarz 不等式和三角不等式实际上都是 (i)、(ii) 的简单推论（见练习 1）。其次，我们要求 $\mathcal H$ 可分，是因为在大多数应用中都会遇到可分空间。这并不是说不存在有趣的不可分例子；问题 2 会给出一个这样的例子。

此外，在 Hilbert 空间的语境中，我们常写 $\lim_{n\to\infty}f_n=f$ 或 $f_n\to f$，表示 $\lim_{n\to\infty}\|f_n-f\|=0$；这与 $d(f_n,f)\to0$ 相同。

以下给出 Hilbert 空间的一些例子。

例 1. 若 $E\subset\mathbb R^d$ 可测且 $m(E)>0$，记 $L^2(E)$ 为支集包含在 $E$ 中的平方可积函数空间：
$$
L^2(E)=\left\{f:\ f\text{ 的支集包含在 }E\text{ 中，且 }\int_E|f(x)|^2\,dx<\infty\right\}.
$$
该空间的内积与范数为
$$
(f,g)=\int_Ef(x)\overline{g(x)}\,dx,\qquad \|f\|=\left(\int_E|f(x)|^2\,dx\right)^{1/2}.
$$
同样，若两个元素只在一个零测集上不同，就把它们视为等价；这保证了 $\|f\|=0$ 蕴含 $f=0$。前面证明的 $L^2(\mathbb R^d)$ 的性质 (i)–(vi) 也推出 $L^2(E)$ 具有这些性质。

例 2. 一个简单例子是有限维复欧几里得空间。确实，
$$
\mathbb C^N=\{(a_1,\ldots,a_N):a_k\in\mathbb C\}
$$
在赋予内积
$$
(a,b)=\sum_{k=1}^{N}a_k\overline{b_k}
$$
后成为 Hilbert 空间，其中 $a=(a_1,\ldots,a_N)$、$b=(b_1,\ldots,b_N)$。其范数为
$$
\|a\|=\left(\sum_{k=1}^{N}|a_k|^2\right)^{1/2}.
$$
同样可以定义实 Hilbert 空间 $\mathbb R^N$。

例 3. 上述例子的无限维对应物是空间 $\ell^2(\mathbb Z)$。按定义，
$$
\ell^2(\mathbb Z)=\left\{(\ldots,a_{-2},a_{-1},a_0,a_1,\ldots):a_i\in\mathbb C,\ \sum_{n=-\infty}^{\infty}|a_n|^2<\infty\right\}.
$$
若用 $a,b$ 表示无穷序列，则 $\ell^2(\mathbb Z)$ 上的内积与范数为
$$
(a,b)=\sum_{k=-\infty}^{\infty}a_k\overline{b_k},\qquad \|a\|=\left(\sum_{k=-\infty}^{\infty}|a_k|^2\right)^{1/2}.
$$
证明 $\ell^2(\mathbb Z)$ 是 Hilbert 空间留作练习 4。这个例子虽然简单，但将会看到，所有无限维可分 Hilbert 空间都只是伪装起来的 $\ell^2(\mathbb Z)$。

该空间稍作变形便得到 $\ell^2(\mathbb N)$，其中只取单侧序列，即
$$
\ell^2(\mathbb N)=\left\{(a_1,a_2,\ldots):a_i\in\mathbb C,\ \sum_{n=1}^{\infty}|a_n|^2<\infty\right\}.
$$
内积和范数以同样方式定义，只是求和指标从 $n=1$ 开始并延伸至无穷。

Hilbert 空间的一个特征性概念是正交性。正交性及其丰富的几何与分析后果，使 Hilbert 空间有别于其他赋范向量空间。下面讨论其中一些性质。

### 2.1 正交性

称 Hilbert 空间 $\mathcal H$ 中满足下式的两个元素 $f,g$ 正交或互相垂直：
$$
(f,g)=0,\qquad\text{记为 }f\perp g.
$$

首先注意，通常的勾股定理在抽象 Hilbert 空间中仍成立。

**命题 2.1**：若 $f\perp g$，则 $\|f+g\|^2=\|f\|^2+\|g\|^2$。

*证明*：由 $(f,g)=0$ 可知 $(g,f)=0$。因此
$$
\begin{aligned}
\|f+g\|^2&=(f+g,f+g)\\
&=\|f\|^2+(f,g)+(g,f)+\|g\|^2\\
&=\|f\|^2+\|g\|^2.
\end{aligned}
$$

Hilbert 空间 $\mathcal H$ 的有限集或可数无限集 $\{e_1,e_2,\ldots\}$ 若满足
$$
(e_k,e_\ell)=\begin{cases}1,&k=\ell,\\0,&k\ne\ell,\end{cases}
$$
则称其为**标准正交集**。换言之，每个 $e_k$ 都是单位向量，且当 $\ell\ne k$ 时，$e_k$ 与 $e_\ell$ 正交。

**命题 2.2**：若 $\{e_k\}_{k=1}^{\infty}$ 是标准正交集，且 $f=\sum a_ke_k\in\mathcal H$，其中求和只有有限项，则
$$
\|f\|^2=\sum|a_k|^2.
$$

这是勾股定理的简单推论。

给定 $\mathcal H$ 中的标准正交子集 $\{e_1,e_2,\ldots\}=\{e_k\}_{k=1}^{\infty}$，一个自然问题是：这个子集是否张成整个 $\mathcal H$，也就是说，$\{e_1,e_2,\ldots\}$ 中元素的有限线性组合是否在 $\mathcal H$ 中稠密？若是，则称 $\{e_k\}_{k=1}^{\infty}$ 为 $\mathcal H$ 的**标准正交基**。有标准正交基时，我们可能会期望每个 $f\in\mathcal H$ 都可写成
$$
f=\sum_{k=1}^{\infty}a_ke_k
$$
其中 $a_k\in\mathbb C$。形式上，对等式两边与 $e_j$ 取内积，并回忆 $\{e_k\}$ 标准正交，可得
$$
(f,e_j)=a_j.
$$

这个问题的动机来自 Fourier 级数。考虑 $\mathcal H=L^2([−\pi,\pi])$ 的情形，内积为 $(f,g)=\frac1{2\pi}\int_{-\pi}^{\pi}f(x)\overline{g(x)}\,dx$，
标准正交集 $\{e_k\}_{k=1}^{\infty}$ 只是对指数函数族 $\{e^{inx}\}_{n=-\infty}^{\infty}$ 重新编号。沿用 Fourier 级数中的记号，我们写 $f\sim\sum_{k=1}^{\infty}a_ke_k$，其中对所有 $j$，$a_j=(f,e_j)$。

下面的定理给出“$\{e_k\}$ 是 $\mathcal H$ 的标准正交基”的四种等价刻画。

**定理 2.3**：标准正交集 $\{e_k\}_{k=1}^{\infty}$ 的下列性质等价：

(i) $\{e_k\}$ 中元素的有限线性组合在 $\mathcal H$ 中稠密。

(ii) 若 $f\in\mathcal H$ 且对所有 $j$ 都有 $(f,e_j)=0$，则 $f=0$。

(iii) 若 $f\in\mathcal H$，且 $S_N(f)=\sum_{k=1}^Na_ke_k$，其中 $a_k=(f,e_k)$，则当 $N\to\infty$ 时，$S_N(f)$ 在范数意义下收敛到 $f$。

(iv) 若 $a_k=(f,e_k)$，则 $\|f\|^2=\sum_{k=1}^{\infty}|a_k|^2$。

*证明*：证明每个性质推出下一个，最后再证 (iv) 推出 (i)。先假设 (i)。给定 $f\in\mathcal H$，且对所有 $j$ 都有 $(f,e_j)=0$，需证明 $f=0$。由假设，存在数列 $\{g_n\}$，其每一项都是 $\{e_k\}$ 中元素的有限线性组合，并且当 $n\to\infty$ 时 $\|f-g_n\|\to0$。由于 $(f,e_j)=0$ 对所有 $j$ 成立，必有 $(f,g_n)=0$ 对所有 $n$ 成立。于是由 Cauchy–Schwarz 不等式，
$$
\|f\|^2=(f,f)=(f,f-g_n)\le\|f\|\,\|f-g_n\|,\qquad\text{对所有 }n.
$$
令 $n\to\infty$，得 $\|f\|^2=0$，故 $f=0$，这证明了 (i) 推出 (ii)。

现在假设 (ii)。给定 $f\in\mathcal H$，令
$$
S_N(f)=\sum_{k=1}^{N}a_ke_k,\qquad a_k=(f,e_k),
$$
并先证明 $S_N(f)$ 收敛到某个 $g\in\mathcal H$。由 $a_k$ 的定义可见 $(f-S_N(f))\perp S_N(f)$，故由勾股定理和命题 2.2，
$$
\tag{2}
\|f\|^2=\|f-S_N(f)\|^2+\|S_N(f)\|^2=\|f-S_N(f)\|^2+\sum_{k=1}^{N}|a_k|^2.
$$
因此 $\|f\|^2\ge\sum_{k=1}^{N}|a_k|^2$。令 $N\to\infty$，得到 Bessel 不等式
$$
\sum_{k=1}^{\infty}|a_k|^2\le\|f\|^2,
$$
这说明级数 $\sum_{k=1}^{\infty}|a_k|^2$ 收敛。于是 $\{S_N(f)\}_{N=1}^{\infty}$ 在 $\mathcal H$ 中构成 Cauchy 列，因为
$$
\|S_N(f)-S_M(f)\|^2=\sum_{k=M+1}^{N}|a_k|^2,\qquad N>M.
$$
由 $\mathcal H$ 的完备性，存在 $g\in\mathcal H$，使当 $N\to\infty$ 时 $S_N(f)\to g$。

固定 $j$。当 $N$ 充分大时，$(f-S_N(f),e_j)=a_j-a_j=0$。由于 $S_N(f)\to g$，可得
$$
(f-g,e_j)=0,\qquad\text{对所有 }j.
$$
由假设 (ii)，$f=g$。因此 $f=\sum_{k=1}^{\infty}a_ke_k$，(ii) 推出 (iii) 得证。

现在假设 (iii)。由 (2) 立即可知，令 $N\to\infty$，便得到
$$
\|f\|^2=\sum_{k=1}^{\infty}|a_k|^2.
$$
最后，若 (iv) 成立，再由 (2) 可知 $\|f-S_N(f)\|\to0$。由于每个 $S_N(f)$ 都是 $\{e_k\}$ 中元素的有限线性组合，四个蕴含关系构成闭环，定理得证。

仔细考察证明可知，对任意标准正交族 $\{e_k\}$，Bessel 不等式都成立。相反，恒等式
$$
\|f\|^2=\sum_{k=1}^{\infty}|a_k|^2,\qquad a_k=(f,e_k),
$$
称为 Parseval 恒等式；它成立当且仅当 $\{e_k\}_{k=1}^{\infty}$ 还是标准正交基。

现在考察标准正交基的存在性。

**定理 2.4**：每个 Hilbert 空间都有标准正交基。

证明的第一步是回忆，按定义 Hilbert 空间 $\mathcal H$ 可分。因此可取 $\mathcal H$ 中的可数元素集 $\mathcal F=\{h_k\}$，使 $\mathcal F$ 中元素的有限线性组合在 $\mathcal H$ 中稠密。

先回忆有限维向量空间中的一个定义。若
$$
a_1g_1+\cdots+a_Ng_N=0,\qquad\text{其中 }a_i\in\mathbb C,
$$
必然推出 $a_1=a_2=\cdots=a_N=0$，则称有限个元素 $g_1,\ldots,g_N$ 线性无关。换言之，任何一个 $g_j$ 都不是其余元素的线性组合。特别地，每个 $g_j$ 都非零。若一个可数元素族的每个有限子集都线性无关，则称该族线性无关。

依次删去那些 $h_k$ 中可由前面的 $h_1,h_2,\ldots,h_{k-1}$ 线性表示的元素，所得族记为 $f_1,f_2,\ldots$。它线性无关，其元素的有限线性组合与 $h_1,h_2,\ldots$ 的有限线性组合相同，因此仍在 $\mathcal H$ 中稠密。

现在用熟悉的 Gram–Schmidt 过程证明定理。给定有限族 $\{f_1,\ldots,f_k\}$，称该族的**张成空间**为其元素的所有有限线性组合组成的集合，记作 $\operatorname{Span}(\{f_1,\ldots,f_k\})$。

用归纳法构造标准正交向量序列 $e_1,e_2,\ldots$，使对所有 $n\ge1$，
$$
\operatorname{Span}(\{e_1,\ldots,e_n\})=\operatorname{Span}(\{f_1,\ldots,f_n\}).
$$
由线性无关性，$f_1\ne0$，故取 $e_1=f_1/\|f_1\|$。接着设已找到标准正交向量 $e_1,\ldots,e_k$，使对某个给定的 $k$，$\operatorname{Span}(\{e_1,\ldots,e_k\})=\operatorname{Span}(\{f_1,\ldots,f_k\})$。尝试令 $e'_{k+1}=f_{k+1}+\sum_{j=1}^{k}a_je_j$。
要使 $(e'_{k+1},e_j)=0$，需取 $a_j=-(f_{k+1},e_j)$；取 $1\le j\le k$ 的这些 $a_j$ 后，$e'_{k+1}$ 与 $e_1,\ldots,e_k$ 正交。又由线性无关假设，$e'_{k+1}\ne0$，故只需将它“归一化”，取 $e_{k+1}=e'_{k+1}/\|e'_{k+1}\|$，便完成归纳步骤。由此得到 $\mathcal H$ 的标准正交基。

注意，我们上面隐含地假设线性无关元素 $f_1,f_2,\ldots$ 有无穷多个。若只有 $N$ 个线性无关向量 $f_1,\ldots,f_N$，用同样方法构造的 $e_1,\ldots,e_N$ 也构成 $\mathcal H$ 的标准正交基。下面的定义区分这两种情形：若 Hilbert 空间 $\mathcal H$ 的标准正交基只含有限个元素，则称 $\mathcal H$ 为**有限维**；否则称 $\mathcal H$ 为**无限维**。

### 2.2 酉映射

保持两个 Hilbert 空间结构的对应关系称为酉变换。更准确地说，设 Hilbert 空间 $\mathcal H$ 与 $\mathcal H'$ 分别带有内积 $(\cdot,\cdot)_{\mathcal H}$、$(\cdot,\cdot)_{\mathcal H'}$，以及相应范数 $\|\cdot\|_{\mathcal H}$、$\|\cdot\|_{\mathcal H'}$。若映射 $U:\mathcal H\to\mathcal H'$ 满足下列条件，则称其为**酉映射**：

(i) $U$ 是线性的，即 $U(\alpha f+\beta g)=\alpha U(f)+\beta U(g)$。

(ii) $U$ 是双射。

(iii) 对所有 $f\in\mathcal H$，$\|Uf\|_{\mathcal H'}=\|f\|_{\mathcal H}$。

有几点观察。首先，由于 $U$ 是双射，它必有逆映射 $U^{-1}:\mathcal H'\to\mathcal H$，且该映射也是酉映射。条件 (iii) 还蕴含：若 $U$ 酉，则
$$
(Uf,Ug)_{\mathcal H'}=(f,g)_{\mathcal H},\qquad f,g\in\mathcal H.
$$
为说明这一点，只需“极化”，也就是注意：对任一带内积 $(\cdot,\cdot)$ 和范数 $\|\cdot\|$ 的向量空间（例如复向量空间），只要 $F,G$ 属于该空间，就有
$$
(F,G)=\frac14\left[\|F+G\|^2-\|F-G\|^2+i\left(\left\|\frac Fi+G\right\|^2-\left\|\frac Fi-G\right\|^2\right)\right].
$$

若存在酉映射 $U:\mathcal H\to\mathcal H'$，则称两个 Hilbert 空间 $\mathcal H$ 与 $\mathcal H'$ **酉等价**或**酉同构**。显然，Hilbert 空间之间的酉同构是一种等价关系。由此便能精确表达先前所说的“所有无限维 Hilbert 空间都相同”，即它们都只是 $\ell^2(\mathbb Z)$ 的不同伪装。

**推论 2.5**：任意两个无限维 Hilbert 空间都酉等价。

*证明*：若 $\mathcal H$ 与 $\mathcal H'$ 是两个无限维 Hilbert 空间，分别在其中选取标准正交基 $\{e_1,e_2,\ldots\}\subset\mathcal H$ 与 $\{e'_1,e'_2,\ldots\}\subset\mathcal H'$。定义映射如下：若 $f=\sum_{k=1}^{\infty}a_ke_k$，则令
$$
U(f)=g,\qquad\text{其中}\qquad g=\sum_{k=1}^{\infty}a_ke'_k.
$$
显然 $U$ 既线性又可逆。此外，由 Parseval 恒等式，
$$
\|Uf\|_{\mathcal H'}^2=\|g\|_{\mathcal H'}^2=\sum_{k=1}^{\infty}|a_k|^2=\|f\|_{\mathcal H}^2,
$$
推论得证。

因此，所有无限维 Hilbert 空间都酉等价于 $\ell^2(\mathbb N)$，进而通过重新编号与 $\ell^2(\mathbb Z)$ 酉等价。类似地还有下列推论。

**推论 2.6**：任意两个有限维 Hilbert 空间酉等价，当且仅当它们维数相同。

因此，每个定义在 $\mathbb C$（或 $\mathbb R$）上的有限维 Hilbert 空间，都酉等价于某个 $\mathbb C^d$（或 $\mathbb R^d$）。

### 2.3 预 Hilbert 空间

Hilbert 空间虽然自然出现，但人们通常先遇到预 Hilbert 空间：也就是说，一个空间 $\mathcal H_0$ 满足 Hilbert 空间的全部定义性质，只是不要求性质 (v)，即不要求完备。研究 Fourier 级数之初便隐含地出现了一个重要例子：空间 $\mathcal H_0=\mathcal R$，由 $[-\pi,\pi]$ 上的 Riemann 可积函数组成，并配备通常的内积。下文将回到这个例子。下章研究偏微分方程的解时还会出现其他例子。

幸运的是，每个预 Hilbert 空间 $\mathcal H_0$ 都可以完备化。

**命题 2.7**：给定带内积 $(\cdot,\cdot)_0$ 的预 Hilbert 空间 $\mathcal H_0$，可找到带内积 $(\cdot,\cdot)$ 的 Hilbert 空间 $\mathcal H$，使得

(i) $\mathcal H_0\subset\mathcal H$。

(ii) 只要 $f,g\in\mathcal H_0$，就有 $(f,g)_0=(f,g)$。

(iii) $\mathcal H_0$ 在 $\mathcal H$ 中稠密。

满足上述命题中关于 $\mathcal H$ 的各项性质的 Hilbert 空间称为 $\mathcal H_0$ 的**完备化**。这里只勾勒 $\mathcal H$ 的构造，因为它与 Cantor 熟悉的构造方法十分类似：用有理数 Cauchy 列将有理数完备化为实数。

具体而言，考虑所有项 $f_n\in\mathcal H_0$ 的 Cauchy 列 $\{f_n\}$，其中 $1\le n<\infty$。在这些列上定义等价关系：若 $f_n-f'_n\to0$（$n\to\infty$），则称 $\{f_n\}$ 与 $\{f'_n\}$ 等价。取所有等价类组成的集合为 $\mathcal H$。容易验证，$\mathcal H$ 继承向量空间结构，并带有内积 $(f,g)=\lim_{n\to\infty}(f_n,g_n)$，
其中 $\{f_n\}$、$\{g_n\}$ 是 $\mathcal H_0$ 中分别代表 $\mathcal H$ 内元素 $f$、$g$ 的 Cauchy 列。接着，对 $f\in\mathcal H_0$，令常列 $f_n=f$ 对所有 $n$ 成立，以此表示 $f$ 为 $\mathcal H$ 中的元素，因而 $\mathcal H_0\subset\mathcal H$。

为说明 $\mathcal H$ 完备，设 $\{F^k\}_{k=1}^{\infty}$ 是 $\mathcal H$ 中的 Cauchy 列，每个 $F^k$ 都由 $\mathcal H_0$ 中的 Cauchy 列 $\{f_n^k\}_{n=1}^{\infty}$ 表示。令 $F\in\mathcal H$ 由列 $\{f_n\}$ 表示，其中 $f_n=f^n_{N(n)}$，并选择 $N(n)$ 使对 $j\ge N(n)$，$\|f^n_{N(n)}-f^n_j\|_0\le1/n$。于是可见 $F^k\to F$。此外，$\mathcal H_0$ 的完备化 $\mathcal H$ 在同构意义下唯一。（见练习 14。）
