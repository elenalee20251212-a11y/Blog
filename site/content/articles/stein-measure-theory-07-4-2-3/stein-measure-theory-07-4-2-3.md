---
title: Real Analysis 第七章 4.2 正则性与 4.3 Besicovitch 集的维数
date: 2026-10-20T23:50:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 50
---

# 7 Hausdorff 测度与分形

### 4.2 当 $d\geq3$ 时集合的正则性

现在将此前针对连续紧支集函数证明的 Radon 变换基本估计推广到一般情形，由此得到定理 4.1 中的正则性结论。

**命题 4.11**：设 $d\geq3$，且 $f\in L^1(\mathbb R^d)\cap L^2(\mathbb R^d)$。则对几乎每个 $\gamma\in S^{d-1}$，有如下结论：

(a) 对每个 $t\in\mathbb R$，$f$ 在平面 $P_{t,\gamma}$ 上可测且可积。

(b) 函数 $R(f)(t,\gamma)$ 关于 $t$ 连续，并且对每个 $\alpha<1/2$ 都满足指数为 $\alpha$ 的 Lipschitz 条件。此外，$f$ 还满足定理 4.5 的不等式 (2) 以及其中将 $R^*(f)$ 换成表达式 (3) 的相应变式。

我们分几步证明。

**步骤 1**：考虑 $f=\chi_O$，其中 $O$ 是有界开集。此时 (a) 显然成立，因为 $O\cap P_{t,\gamma}$ 是 $P_{t,\gamma}$ 中的有界开集。因此，对所有 $(t,\gamma)$，$R(f)(t,\gamma)$ 都有定义。

接下来，可取一列非负连续紧支集函数 $\{f_n\}$，使得对每个 $x$，当 $n\to\infty$ 时 $f_n(x)$ 单调递增并趋于 $f(x)$。由单调收敛定理，对每个 $(t,\gamma)$，都有 $R(f_n)(t,\gamma)\to R(f)(t,\gamma)$，且对每个 $\gamma\in S^{d-1}$，也有 $R^*(f_n)(\gamma)\to R^*(f)(\gamma)$。因此，刚刚证明的不等式 (2) 对 $f=\chi_O$（其中 $O$ 为有界开集）也成立。

**步骤 2**：现在考虑 $f=\chi_E$，其中 $E$ 是零测集，并先假设 $E$ 有界。可取递减的有界开集列 $\{O_n\}$，使得 $E\subset O_n$，且当 $n\to\infty$ 时 $m(O_n)\to0$。

令 $\widetilde E=\bigcap O_n$。由于对所有 $(t,\gamma)$，$\widetilde E\cap P_{t,\gamma}$ 都可测，函数 $R(\chi_{\widetilde E})(t,\gamma)$ 和 $R^*(\chi_{\widetilde E})(\gamma)$ 都有定义。然而，$R^*(\chi_{\widetilde E})(\gamma)\leq R^*(\chi_{O_n})(\gamma)$，且 $R^*(\chi_{O_n})$ 随 $n$ 递减。因此，由刚刚对 $f=\chi_{O_n}$ 证明的不等式 (2) 可知，对几乎每个 $\gamma$，$R^*(\chi_{\widetilde E})(\gamma)=0$。由于 $E\subset\widetilde E$，这就说明对几乎每个 $\gamma$、每个 $t\in\mathbb R$，集合 $E\cap P_{t,\gamma}$ 的 $(d-1)$ 维测度为零。将不有界的零测集写成有界零测集的可数并，便立即将此结论推广到一般情形。因此推论 4.2 得证。

**步骤 3**：现在设 $f$ 是有界可测函数，且支集包含在某个有界集合中。用熟知的方法，可取一列连续函数 $\{f_n\}$，使其一致有界、支集包含在一个固定紧集内，且 $f_n(x)\to f(x)$ 几乎处处。由有界收敛定理，$\|f_n-f\|_{L^1}$ 和 $\|f_n-f\|_{L^2}$ 都趋于 $0$。必要时选取子列，可设
$$\|f_n-f\|_{L^1}+\|f_n-f\|_{L^2}\leq2^{-n}.$$
由步骤 2，对几乎每个 $\gamma\in S^{d-1}$，对每个 $t\in\mathbb R$，$f_n(x)\to f(x)$ 在 $P_{t,\gamma}$ 上关于 $m_{d-1}$ 几乎处处成立。因此，对这些 $(t,\gamma)$ 再由有界收敛定理可知 $R(f_n)(t,\gamma)\to R(f)(t,\gamma)$，并据此定义 $R(f)$。

现在将定理 4.5 用于 $f_n-f_{n-1}$，得到
$$\sum_{n=1}^{\infty}\int_{S^{d-1}}R^*(f_n-f_{n-1})(\gamma)\,d\sigma(\gamma)\leq c\sum_{n=1}^{\infty}2^{-n}<\infty.$$
这意味着对几乎每个 $\gamma\in S^{d-1}$，
$$\sum_n\sup_t|R(f_n)(t,\gamma)-R(f_{n-1})(t,\gamma)|<\infty,$$
因此对这些 $\gamma$，函数列 $R(f_n)(t,\gamma)$ 一致收敛。于是 $R(f)(t,\gamma)$ 关于 $t$ 连续，而且不等式 (2) 对此 $f$ 也成立。将 (2) 换成 (3)，同样可推出相应的不等式。

最后，对 $L^1\cap L^2$ 中的一般 $f$，用一列有界且支集有界的函数逼近。论证细节与上述情形类似，留给读者完成。

命题 4.11 的特殊情形 $f=\chi_E$ 给出定理 4.1。

### 4.3 Besicovitch 集的维数为 $2$

现在证明定理 4.4，即任意 Besicovitch 集的 Hausdorff 维数都是 $2$。我们使用定理 4.10 的不等式
$$\int_{S^1}R^*_\delta(f)(\gamma)\,d\sigma(\gamma)\leq c\bigl(\log(1/\delta)\bigr)^{1/2}\bigl(\|f\|_{L^1(\mathbb R^2)}+\|f\|_{L^2(\mathbb R^2)}\bigr).$$
证明该不等式时，假设 $f$ 连续且有紧支集。在这里，通过简单的极限论证可将其推广到 $f\in L^1\cap L^2$ 的一般情形，因为若 $f_n\to f$ 于 $L^1$ 范数，则对所有 $\gamma$，$R^*_\delta(f_n)(\gamma)\to R^*_\delta(f)(\gamma)$。

现在设 $F$ 是 Besicovitch 集，并固定 $0<\alpha<2$。假设 $F\subset\bigcup_{i=1}^{\infty}B_i$，其中 $B_i$ 是直径小于某个给定数的球。我们必须证明
$$\sum_i(\operatorname{diam}B_i)^\alpha\geq c_\alpha>0.$$
分两步论证。先考察一个简单情形，以说明证明思路。

**情形 1**：先假设所有球 $B_i$ 的直径都相等，均为 $\delta$（$\delta\leq1/2$），而且覆盖中只有有限个球，记其数目为 $N$。我们要证明 $N\delta^\alpha\geq c_\alpha$。

令 $B_i^*$ 为 $B_i$ 的二倍扩张，并令 $F^*=\bigcup_iB_i^*$。显然，
$$m(F^*)\leq cN\delta^2.$$
由于 $F$ 是 Besicovitch 集，对每个 $\gamma\in S^1$，都有一条与 $\gamma$ 垂直、长度为 $1$ 且包含于 $F$ 的线段 $s_\gamma$。按构造，$s_\gamma$ 上任一点的距离小于 $\delta$ 的所有平移点都属于 $F^*$。因此，对每个 $\gamma$，
$$R^*_\delta(\chi_{F^*})(\gamma)\geq1.$$

在不等式 (6) 中取 $f=\chi_{F^*}$。由 Cauchy–Schwarz 不等式以及 $F^*$ 有界，可知
$$\|\chi_{F^*}\|_{L^1(\mathbb R^2)}\leq c\|\chi_{F^*}\|_{L^2(\mathbb R^2)}\leq c\bigl(m(F^*)\bigr)^{1/2}.$$
于是
$$c\leq N^{1/2}\delta\bigl(\log(1/\delta)\bigr)^{1/2}.$$
当 $\alpha<2$ 时，这推出 $N\delta^\alpha\geq c_\alpha$。

**情形 2**：现在处理一般情形。设 $F\subset\bigcup_{i=1}^{\infty}B_i$，其中每个球 $B_i$ 的直径都小于 $1$。Hausdorff 覆盖可以取任意精细，因此可令直径上界小于 $1/2$，以确保随后从 $k=1$ 起的各组覆盖所有球；原文在覆盖上界和分组起点之间存在这一范围差异，详见工作日志。对每个整数 $k$，令 $N_k$ 表示集合 $\{B_i\}$ 中满足
$$2^{-k-1}\leq\operatorname{diam}B_i\leq2^{-k}$$
的球的数目。我们要证明 $\sum_{k=0}^{\infty}N_k2^{-k\alpha}\geq c_\alpha$。事实上，我们将证明更强的结论：存在正整数 $k'$，使得 $N_{k'}2^{-k'\alpha}\geq c_\alpha$。

令
$$F_k=F\cap\bigcup_{2^{-k-1}\leq\operatorname{diam}B_i\leq2^{-k}}B_i,\qquad F_k^*=\bigcup_{2^{-k-1}\leq\operatorname{diam}B_i\leq2^{-k}}B_i^*,$$
其中 $B_i^*$ 表示 $B_i$ 的二倍扩张。注意，对所有 $k$，
$$m(F_k^*)\leq cN_k2^{-2k}.$$
这里 $m$ 是平面上的 Lebesgue 测度；原文此处印作 $m_1$，但左端是平面面积，且后续使用 $L^2(\mathbb R^2)$ 范数，故应为 $m$。

由于 $F$ 是 Besicovitch 集，对每个 $\gamma\in S^1$，都有一条完全包含在 $F$ 中的单位线段 $s_\gamma$。现在将“$s_\gamma$ 中有较大部分属于某个 $F_k$”这一事实精确化。

取实数列 $\{a_k\}_{k=0}^{\infty}$，使得 $0\leq a_k\leq1$、$\sum a_k=1$，但 $a_k$ 不会过快趋于 $0$。例如，取 $a_k=c_\epsilon2^{-\epsilon k}$，其中 $c_\epsilon=1-2^{-\epsilon}$，且 $\epsilon>0$ 充分小。

必存在某个 $k$，使得
$$m_1(s_\gamma\cap F_k)\geq a_k.$$
否则，由 $F=\bigcup F_k$ 可得 $m_1(s_\gamma\cap F)<\sum a_k=1$，这与 $m_1(s_\gamma\cap F)=1$（因为 $s_\gamma$ 完全包含在 $F$ 中）矛盾。

对这个 $k$，有
$$R^*_{2^{-k}}(\chi_{F_k^*})(\gamma)\geq a_k,$$
因为距 $F_k$ 小于 $2^{-k}$ 的任何点都属于 $F_k^*$。由于所选的 $k$ 可能随 $\gamma$ 变化，令
$$E_k=\{\gamma:R^*_{2^{-k}}(\chi_{F_k^*})(\gamma)\geq a_k\}.$$
由前述观察，$S^1=\bigcup_{k=1}^{\infty}E_k$。因此至少存在一个 $k$，记作 $k'$，使得 $m(E_{k'})\geq2\pi a_{k'}$；否则，由 $m(S^1)=2\pi$ 以及 $\sum a_k=1$ 会得到矛盾。于是
$$2\pi a_{k'}^2=2\pi a_{k'}a_{k'}\leq\int_{E_{k'}}a_{k'}\,d\sigma(\gamma)\leq\int_{S^1}R^*_{2^{-k'}}(\chi_{F_{k'}^*})(\gamma)\,d\sigma(\gamma).$$
由基本不等式 (6)，
$$a_{k'}^2\leq c\bigl(\log 2^{k'}\bigr)^{1/2}\|\chi_{F_{k'}^*}\|_{L^2(\mathbb R^2)}.$$
回忆按定义 $a_k\approx2^{-\epsilon k}$，并注意 $\|\chi_{F_{k'}^*}\|_{L^2}\leq cN_{k'}^{1/2}2^{-k'}$，便得
$$2^{(1-2\epsilon)k'}\leq c\bigl(\log 2^{k'}\bigr)^{1/2}N_{k'}^{1/2}.$$
只要 $4\epsilon<2-\alpha$，最后这个不等式便保证 $N_{k'}2^{-\alpha k'}\geq c_\alpha$。定理 4.4 得证。$\square$
