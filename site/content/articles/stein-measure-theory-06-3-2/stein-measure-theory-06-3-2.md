---
title: Real Analysis 第六章 3.2 极坐标积分公式
date: 2026-10-20T18:02:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 35
---

# 6 抽象测度与积分理论

### 3.2 极坐标积分公式

点 $x\in\mathbb R^d\setminus\{0\}$ 的极坐标为一对 $(r,\gamma)$，其中 $0<r<\infty$，$\gamma$ 属于单位球面 $S^{d-1}=\{x\in\mathbb R^d:|x|=1\}$。它们由下式确定：
$$
\tag{8}
r=|x|,\qquad\gamma=\frac{x}{|x|},\qquad\text{反过来 }x=r\gamma.
$$

本节要讨论的公式，在作适当定义并满足适当假设时表述如下：
$$
\tag{9}
\int_{\mathbb R^d}f(x)\,dx=\int_{S^{d-1}}\left(\int_0^\infty f(r\gamma)r^{d-1}\,dr\right)d\sigma(\gamma).
$$

为此考虑以下两个测度空间。首先，令 $X_1=(0,\infty)$，$\mathcal M_1$ 为 $(0,\infty)$ 中的 Lebesgue 可测集全体，并定义 $d\mu_1(r)=r^{d-1}dr$，也就是说 $\mu_1(E)=\int_Er^{d-1}\,dr$。其次，令 $X_2=S^{d-1}$，并用 (9) 所隐含的方式确定测度 $\mu_2=\sigma$。具体地，给定 $E\subset S^{d-1}$，令 $\widetilde E=\left\{x\in\mathbb R^d:\frac{x}{|x|}\in E,\ 0<|x|<1\right\}$，它是单位球中“端点”位于 $E$ 的“扇形区域”。当且仅当 $\widetilde E$ 是 $\mathbb R^d$ 中的 Lebesgue 可测集时，称 $E\in\mathcal M_2$，并定义 $\mu_2(E)=\sigma(E)=d\,m(\widetilde E)$，其中 $m$ 是 $\mathbb R^d$ 上的 Lebesgue 测度。

由此可知，$(X_1,\mathcal M_1,\mu_1)$ 与 $(X_2,\mathcal M_2,\mu_2)$ 都是完备且 $\sigma$-有限的测度空间。注意，球面 $S^{d-1}$ 上有度量 $d(\gamma,\gamma')=|\gamma-\gamma'|$，其中 $\gamma,\gamma'\in S^{d-1}$。若 $E$ 是相对于该度量的开集，则 $\widetilde E$ 是 $\mathbb R^d$ 中的开集，故 $E$ 是球面上的可测集。

**定理 3.4**：设 $f$ 是 $\mathbb R^d$ 上的可积函数。则对几乎处处的 $\gamma\in S^{d-1}$，截面 $f^\gamma$（定义为 $f^\gamma(r)=f(r\gamma)$）关于测度 $r^{d-1}dr$ 可积。此外，$\int_0^\infty f^\gamma(r)r^{d-1}\,dr$ 是 $S^{d-1}$ 上的可积函数，且公式 (9) 成立。交换 $r$ 与 $\gamma$ 的积分次序也有相应结论。

*证明*：考虑定理 3.3 给出的 $X_1\times X_2$ 上的乘积测度 $\mu=\mu_1\times\mu_2$。由于 $X_1\times X_2=\{(r,\gamma):0<r<\infty,\ \gamma\in S^{d-1}\}$ 可与 $\mathbb R^d\setminus\{0\}$ 对应，我们可把 $\mu$ 看成后一个空间上的测度。主要任务是证明它与该空间上的 Lebesgue 测度（限制）一致。先断言，对每个可测矩形 $E=E_1\times E_2$，有
$$
\tag{10}
m(E)=\mu(E),
$$
且此时 $\mu(E)=\mu_1(E_1)\mu_2(E_2)$。事实上，当 $E_1=(0,1)$、$E_2\subset S^{d-1}$ 为任意可测集时，此式成立，因为 $E=E_1\times E_2$ 就是扇形区域 $\widetilde E_2$，而 $\mu_1(E_1)=1/d$。

由 Lebesgue 测度关于伸缩的相对不变性，当 $E=(0,b)\times E_2$、$b>0$ 时，(10) 仍成立。通过一个简单的极限论证，可得 $E_1=(0,a]$ 时结论成立；再用相减可得对所有开区间 $E_1=(a,b)$ 成立，进而对所有开集成立。（事实上，可取闭集 $F_1\subset E_1\subset O_1$，其中 $O_1$ 开，并使 $m_1(O_1)-\epsilon\le m_1(E_1)\le m_1(F_1)+\epsilon$；再对 $F_1\times E_2$ 和 $O_1\times E_2$ 应用已证结论。）所以对所有可测矩形都有 $m(E_1\times E_2)=\mu_1(E_1)\mu_2(E_2)$，并且对所有可测矩形的有限并也成立。这正是定理 3.3 证明中出现的代数 $\mathcal A$。由定理 1.5 的扩张唯一性，此恒等式延拓到 $\mathcal A$ 生成的 $\sigma$-代数 $\mathcal M$ 上。总之，对每个 $E\in\mathcal M$，公式 (9) 对 $f=\chi_E$ 成立。

进一步注意，$\mathbb R^d\setminus\{0\}$ 中的任意开集都可写成可数个矩形 $A_j\times B_j$ 的并，其中 $A_j$ 与 $B_j$ 分别是 $(0,\infty)$ 与 $S^{d-1}$ 中的开集。（这一小技术点见练习 12。）因此任意开集都属于 $\mathcal M$，从而每个 Borel 集也属于 $\mathcal M$。于是当 $E$ 是 $\mathbb R^d\setminus\{0\}$ 中的 Borel 集时，(9) 对 $f=\chi_E$ 成立。

任意 Lebesgue 可测集 $E'\subset\mathbb R^d\setminus\{0\}$ 都可写成不交并 $E'=E\cup Z$，其中 $E$ 是 Borel 集，且 $Z\subset F$，$F$ 是零测 Borel 集。因此公式 (9) 对任意 Lebesgue 可测集的特征函数也成立。最后，依照熟悉的步骤先将 (9) 推广到简单函数，再由单调收敛定理推广到非负可积函数，进而推广到一般情形，定理得证。$\square$
