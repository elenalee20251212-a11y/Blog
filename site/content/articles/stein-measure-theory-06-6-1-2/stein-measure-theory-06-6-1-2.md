---
title: Real Analysis 第六章 6.1 谱定理陈述与 6.2 正算子
date: 2026-10-20T19:35:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 40
---

# 6 抽象测度与积分理论

### 6* 附录：谱定理

本附录概述 Hilbert 空间上有界对称算子的谱定理的证明。证明中不居核心地位的细节留给有兴趣的读者补充。该定理也展示了本章所讨论的 Lebesgue–Stieltjes 积分思想的一项有趣应用。

### 6.1 定理陈述

一个基本概念是 Hilbert 空间 $H$ 上的谱族（或称谱分解）。它是一个从 $\mathbb R$ 到 $H$ 上正交投影的函数 $\lambda\mapsto E(\lambda)$，并满足下列条件：

(i) $E(\lambda)$ 递增，即对每个 $f\in H$，$\|E(\lambda)f\|$ 是 $\lambda$ 的递增函数。

(ii) 存在区间 $[a,b]$，使得当 $\lambda<a$ 时 $E(\lambda)=0$，当 $\lambda\geq b$ 时 $E(\lambda)=I$。这里 $I$ 表示 $H$ 上的恒等算子。

(iii) $E(\lambda)$ 右连续，即对每个 $\lambda$ 以及每个 $f\in H$，
$$\lim_{\substack{\mu\to\lambda\\\mu>\lambda}}E(\mu)f=E(\lambda)f.$$

注意，性质 (i) 等价于以下三个断言中的任意一个（均对所有 $\mu>\lambda$ 成立）：(a) $E(\mu)$ 的值域包含 $E(\lambda)$ 的值域；(b) $E(\mu)E(\lambda)=E(\lambda)$；(c) $E(\mu)-E(\lambda)$ 是正交投影。

给定谱族 $\{E(\lambda)\}$ 和 $f\in H$，注意函数 $\lambda\mapsto(E(\lambda)f,f)=\|E(\lambda)f\|^2$ 也递增。因此，由极化恒等式（见第四章第 5 节）可知，对任意 $f,g\in H$，函数 $F(\lambda)=(E(\lambda)f,g)$ 是有界变差的，而且右连续。有了这两点，便可陈述主要结果。

**定理 6.1**：设 $T$ 是 Hilbert 空间 $H$ 上的有界对称算子。则存在一个谱族 $\{E(\lambda)\}$，使得
$$T=\int_{a-}^{b}\lambda\,dE(\lambda),$$
其中对每个 $f,g\in H$，
$$
\tag{32}
(Tf,g)=\int_{a-}^{b}\lambda\,d(E(\lambda)f,g)=\int_{a-}^{b}\lambda\,dF(\lambda).
$$
右侧积分按照 Lebesgue–Stieltjes 意义理解，见第 3.3 节的 (iii)、(iv)。

该结果以如下方式涵盖紧对称算子 $T$ 的谱定理。设 $\{\varphi_k\}$ 是 $T$ 的特征向量的标准正交基，相应特征值为 $\lambda_k$；由第四章定理 6.2 保证此基存在。此时通过如下正交展开定义谱族：
$$E(\lambda)f\sim\sum_{\lambda_k\leq\lambda}(f,\varphi_k)\varphi_k,$$
并且容易验证，它满足上述条件 (i)、(ii)、(iii)。还注意到
$\|E(\lambda)f\|^2=\sum_{\lambda_k\leq\lambda}|(f,\varphi_k)|^2$，
所以 $F(\lambda)=(E(\lambda)f,g)$ 是第三章第 3.3 节所说的纯跳跃函数。

### 6.2 正算子

定理的证明依赖于算子正性的概念。若 $T$ 是对称算子且对所有 $f\in H$ 都有 $(Tf,f)\geq0$，则称 $T$ 为正算子，记作 $T\geq0$。（注意，$T$ 对称时，$(Tf,f)$ 自动为实数。）记 $T_1\geq T_2$，是指 $T_1-T_2\geq0$。对两个正交投影，$E_2\geq E_1$ 当且仅当对所有 $f\in H$ 都有 $\|E_2f\|\geq\|E_1f\|$；这又等价于上文的性质 (a)–(c)。还注意，若 $S$ 对称，则 $S^2=T$ 是正算子。现在对对称算子 $T$，记
$$
\tag{33}
a=\min_{\|f\|\leq1}(Tf,f),\qquad b=\max_{\|f\|\leq1}(Tf,f).
$$

**命题 6.2**：设 $T$ 对称。则 $\|T\|\leq M$ 当且仅当 $-MI\leq T\leq MI$。因此 $\|T\|=\max(|a|,|b|)$。

这是第四章 (7) 的推论。

**命题 6.3**：设 $T$ 是正算子。则存在对称算子 $S$（可写作 $T^{1/2}$），使得 $S^2=T$，且 $S$ 与每个和 $T$ 交换的算子都交换。

最后一个断言的意思是，若某算子 $A$ 满足 $AT=TA$，则 $AS=SA$。

如下证明 $S$ 的存在。乘以适当的正数后，可假设 $\|T\|\leq1$。考虑 $(1-t)^{1/2}$ 的二项式展开 $(1-t)^{1/2}=\sum_{k=0}^{\infty}b_kt^k$，其中 $|t|<1$。
这里需要的事实是 $b_k$ 都是实数且 $\sum_{k=0}^{\infty}|b_k|<\infty$。直接计算幂级数可得 $b_0=1$、$b_1=-1/2$、$b_2=-1/8$；一般地，当 $k\geq2$ 时，$b_k=-\frac{1}{2}\cdot\frac{1}{2}\cdots\frac{k-3/2}{k!}$，由此可知 $b_k=O(k^{-3/2})$。或者，更简单地，由于 $k\geq1$ 时 $b_k<0$，令 $t\to1$，由定义得到 $-\sum_{k=1}^{\infty}b_k=1$，所以 $\sum_{k=0}^{\infty}|b_k|=2$。

令 $s_n(t)=\sum_{k=0}^{n}b_kt^k$。那么多项式
$$
\tag{34}
s_n^2(t)-(1-t)=\sum_{k=0}^{2n}c_k^nt^k
$$
满足 $\sum_{k=0}^{2n}|c_k^n|\to0$（$n\to\infty$）。事实上，$s_n(t)=(1-t)^{1/2}-r_n(t)$，其中 $r_n(t)=\sum_{k=n+1}^{\infty}b_kt^k$，故 $s_n^2(t)-(1-t)=-r_n^2(t)-2s_n(t)r_n(t)$。左边显然是次数不超过 $2n$ 的多项式；比较右边的系数可知 $|c_k^n|$ 被 $3\sum_{j>n}|b_j||b_{k-j}|$ 控制。因此立即得到 $\sum_k|c_k^n|=O(\sum_{j>n}|b_j|)\to0$，如所断言。

为应用此式，令 $T_1=I-T$；则 $0\leq T_1\leq I$，由命题 6.2，$\|T_1\|\leq1$。令 $S_n=s_n(T_1)=\sum_{k=0}^{n}b_kT_1^k$，其中 $T_1^0=I$。在算子范数下，$\|S_n-S_m\|\leq\sum_{k\geq\min(n,m)}|b_k|\longrightarrow0$（$n,m\to\infty$），因为 $\|T_1^k\|\leq\|T_1\|^k\leq1$。所以 $S_n$ 收敛到某算子 $S$。显然每个 $S_n$ 都对称，故 $S$ 也对称。此外，由 (34)，$S_n^2-T=\sum_{k=0}^{2n}c_k^nT_1^k$，因此 $\|S_n^2-T\|\leq\sum_k|c_k^n|\longrightarrow0$（$n\to\infty$），这蕴含 $S^2=T$。最后，若 $A$ 与 $T$ 交换，则显然 $A$ 与 $T$ 的每个多项式交换，因而与 $S_n$ 交换，继而与 $S$ 交换。命题得证。

**命题 6.4**：若 $T_1,T_2$ 是彼此交换的正算子，则乘积 $T_1T_2$ 也是正算子。

确实，若 $S$ 是上一个命题所给出的 $T_1$ 的平方根，则 $T_1T_2=SS T_2=ST_2S$，所以 $(T_1T_2f,f)=(ST_2Sf,f)=(T_2Sf,Sf)$；因为 $S$ 对称，最后一项非负。

**命题 6.5**：设 $T$ 对称，且 $a,b$ 由 (33) 定义。若实系数多项式 $p(t)=\sum_{k=0}^{n}c_kt^k$ 在 $[a,b]$ 上为正，则算子 $p(T)=\sum_{k=0}^{n}c_kT^k$ 为正算子。

为此，将 $p(t)$ 写成如下因式乘积：$p(t)=c\prod_j(t-\rho_j)\prod_k(\rho'_k-t)\prod_\ell\bigl((t-\mu_\ell)^2+\nu_\ell^2\bigr)$，其中 $c>0$；第三个乘积对应 $p(t)$ 的非实根（成共轭对出现），以及位于 $(a,b)$ 内、必为偶数重根的实根。第一个乘积包含满足 $\rho_j\leq a$ 的实根，第二个乘积包含满足 $\rho'_k\geq b$ 的实根。每个因子 $T-\rho_jI$、$\rho'_kI-T$ 和 $(T-\mu_\ell I)^2+\nu_\ell^2I$ 都是正算子，且这些因子彼此交换。因此由上一个命题得出所需结论。

**推论 6.6**：若 $p(t)$ 是实系数多项式，则
$$\|p(T)\|\leq\sup_{t\in[a,b]}|p(t)|.$$

由命题 6.2 立即得到此结论，因为令 $M=\sup_{t\in[a,b]}|p(t)|$，则 $-M\leq p(t)\leq M$，从而 $-MI\leq p(T)\leq MI$。

**命题 6.7**：设 $\{T_n\}$ 是正算子列，且对所有 $n$ 都有 $T_n\geq T_{n+1}$。则存在正算子 $T$，使得对每个 $f\in H$，当 $n\to\infty$ 时 $T_nf\to Tf$。

*证明*：对每个固定的 $f\in H$，正数列 $(T_nf,f)$ 递减，因而收敛。现在注意，若 $S$ 是满足 $\|S\|\leq M$ 的正算子，则
$$
\tag{35}
\|S(f)\|^2\leq(Sf,f)^{1/2}M^{3/2}\|f\|.
$$
事实上，对所有实数 $t$，二次式 $\bigl(S(tI+S)f,(tI+S)f\bigr)=t^2(Sf,f)+2t(Sf,Sf)+(S^2f,Sf)$ 都非负。因此其判别式非正，即 $\|S(f)\|^4\leq(Sf,f)(S^2f,Sf)$，从而得到 (35)。

在此取 $S=T_n-T_m$，其中 $n\leq m$。则 $\|T_n-T_m\|\leq\|T_n\|\leq\|T_1\|=M$；又当 $n,m\to\infty$ 时，$((T_n-T_m)f,f)\to0$。由此可知 $\|T_nf-T_mf\|\to0$，故 $\lim_{n\to\infty}T_n(f)=T(f)$ 存在，而 $T$ 显然也是正算子。$\square$
