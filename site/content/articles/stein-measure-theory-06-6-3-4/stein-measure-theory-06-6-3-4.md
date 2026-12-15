---
title: Real Analysis 第六章 6.3 谱定理证明与 6.4 谱
date: 2026-10-20T20:05:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 41
---

# 6 抽象测度与积分理论

### 6.3 定理的证明

从给定的对称算子 $T$ 出发，并令 $a,b$ 由 (33) 定义，我们将进一步利用这样的思想：把每个适当的函数 $\Phi$（定义在 $[a,b]$ 上）与对称算子 $\Phi(T)$ 联系起来。我们逐步扩大函数 $\Phi$ 的范围。

首先，若 $\Phi$ 是实系数多项式 $\sum_{k=0}^{n}c_kt^k$，则仍像前面一样定义 $\Phi(T)=\sum_{k=0}^{n}c_kT^k$。注意，这种对应是同态：若 $\Phi=\Phi_1+\Phi_2$，则 $\Phi(T)=\Phi_1(T)+\Phi_2(T)$；若 $\Phi=\Phi_1\Phi_2$，则 $\Phi(T)=\Phi_1(T)\Phi_2(T)$。此外，由于 $\Phi$ 为实值（且 $c_k$ 为实数），$\Phi(T)$ 是对称算子。

其次，由于 $[a,b]$ 上每个实值连续函数 $\Phi$ 都可由多项式 $p_n$ 一致逼近（例如见第一册第五章第 1.8 节），由推论 6.6 可知，数列 $p_n(T)$ 在算子范数下收敛到一个极限，记作 $\Phi(T)$；而且此极限与逼近 $\Phi$ 的多项式数列无关。$\Phi(T)$ 自动是对称算子。若 $\Phi(t)\geq0$ 在 $[a,b]$ 上成立，则总可选取在 $[a,b]$ 上为正的逼近多项式列，所以 $\Phi(T)\geq0$。

最后，若 $\Phi$ 可表示为递减的正连续函数列 $\{\Phi_n(t)\}$ 的逐点极限，即 $\Phi(t)=\lim_{n\to\infty}\Phi_n(t)$，则也定义 $\Phi(T)$。事实上，由命题 6.7 和前面对 $\Phi_n$ 的结论，算子列 $\Phi_n(T)$ 的极限 $\lim_{n\to\infty}\Phi_n(T)$ 存在。为说明此极限与数列 $\{\Phi_n\}$ 的选取无关，从而 $\Phi(T)$ 定义良好，另取一个递减连续函数列 $\{\Phi'_n\}$，也逐点收敛到 $\Phi$。给定 $\epsilon>0$ 并固定 $k$，对充分大的 $n$，有 $\Phi'_n(t)\leq\Phi_k(t)+\epsilon$ 对所有 $t$ 成立。因此 $\Phi'_n(T)\leq\Phi_k(T)+\epsilon I$。先对 $n$ 取极限，再对 $k$ 取极限，最后令 $\epsilon\to0$，得 $\lim_n\Phi'_n(T)\leq\lim_k\Phi_k(T)$。由对称性，反向不等式也成立，故两个极限相同。还要注意，对于这样得到的一对极限函数，若 $[a,b]$ 上 $\Phi_1(t)\leq\Phi_2(t)$，则 $\Phi_1(T)\leq\Phi_2(T)$。

构造谱族所需的基本函数 $\Phi$ 为 $\Phi=\varphi_\lambda$，对每个实数 $\lambda$ 定义
$$\varphi_\lambda(t)=\begin{cases}1,&t\leq\lambda,\\0,&\lambda<t.\end{cases}$$
注意，$\varphi_\lambda(t)=\lim_{n\to\infty}\varphi^n_\lambda(t)$，其中当 $t\leq\lambda$ 时 $\varphi^n_\lambda(t)=1$，当 $t\geq\lambda+1/n$ 时 $\varphi^n_\lambda(t)=0$，而 $\varphi^n_\lambda(t)$ 在 $[\lambda,\lambda+1/n]$ 上为线性函数。因此每个 $\varphi_\lambda$ 都是递减连续函数列的极限。依照上述定义，令
$$E(\lambda)=\varphi_\lambda(T).$$

由于当 $\lambda_1\leq\lambda_2$ 时，$\varphi_{\lambda_1}(t)\varphi_{\lambda_2}(t)=\varphi_{\lambda_1}(t)$，有 $E(\lambda_1)E(\lambda_2)=E(\lambda_1)$。所以每个 $E(\lambda)$ 都满足 $E(\lambda)^2=E(\lambda)$；又因它对称，故为正交投影。此外，对每个 $f\in H$，
$$\|E(\lambda_1)f\|=\|E(\lambda_1)E(\lambda_2)f\|\leq\|E(\lambda_2)f\|,$$
因此 $E(\lambda)$ 递增。显然，当 $\lambda<a$ 时，$\varphi_\lambda(t)$ 在 $[a,b]$ 上恒为 $0$，故 $E(\lambda)=0$；当 $\lambda\geq b$ 时，$E(\lambda)=I$。

接下来证明 $E(\lambda)$ 右连续。固定 $f\in H$ 和 $\epsilon>0$。存在某个 $n$，使 $\|E(\lambda)f-\varphi^n_\lambda(T)f\|<\epsilon$；此后固定该 $n$。当 $\mu\to\lambda$ 时，$\varphi^n_\mu(t)$ 关于 $t$ 一致收敛到 $\varphi^n_\lambda(t)$。所以对某个适当的 $\delta$，若 $|\mu-\lambda|<\delta$，就有 $\sup_t|\varphi^n_\mu(t)-\varphi^n_\lambda(t)|<\epsilon$。由推论 6.6，$\|\varphi^n_\mu(T)-\varphi^n_\lambda(T)\|<\epsilon$，从而 $\|E(\lambda)f-\varphi^n_\mu(T)f\|<2\epsilon$（原文此处漏写了末项中的作用向量 $f$）。当 $\mu\geq\lambda$ 时，$E(\mu)E(\lambda)=E(\lambda)$ 且 $E(\mu)\varphi^n_\mu(T)=E(\mu)$。因此只要 $\lambda\leq\mu\leq\lambda+\delta$，便有 $\|E(\lambda)f-E(\mu)f\|<2\epsilon$。由于 $\epsilon$ 任意，右连续性得证。

最后验证谱表示式 (32)。取 $[a,b]$ 的任意分割 $a=\lambda_0<\lambda_1<\cdots<\lambda_k=b$，并设 $\max_j(\lambda_j-\lambda_{j-1})<\delta$。由于
$$t=\sum_{j=1}^{k}t\bigl(\varphi_{\lambda_j}(t)-\varphi_{\lambda_{j-1}}(t)\bigr)+t\varphi_{\lambda_0}(t),$$
注意到
$$t\leq\sum_{j=1}^{k}\lambda_j\bigl(\varphi_{\lambda_j}(t)-\varphi_{\lambda_{j-1}}(t)\bigr)+\lambda_0\varphi_{\lambda_0}(t)\leq t+\delta.$$
把这些函数作用于算子 $T$，得到
$$T\leq\sum_{j=1}^{k}\lambda_j\bigl(E(\lambda_j)-E(\lambda_{j-1})\bigr)+\lambda_0E(\lambda_0)\leq T+\delta I,$$
因此 $T$ 与上式中的和在算子范数下相差至多 $\delta$。于是
$$\left|(Tf,f)-\sum_{j=1}^{k}\lambda_j\int_{(\lambda_{j-1},\lambda_j]}d(E(\lambda)f,f)-\lambda_0(E(\lambda_0)f,f)\right|\leq\delta\|f\|^2.$$
令分割的网格大小 $\delta\to0$，上述和趋于 $\int_{a-}^{b}\lambda\,d(E(\lambda)f,f)$。所以 $(Tf,f)=\int_{a-}^{b}\lambda\,d(E(\lambda)f,f)$，再由极化恒等式得到 (32)。

类似论证还表明，若 $\Phi$ 在 $[a,b]$ 上连续，则算子 $\Phi(T)$ 有相应的谱表示
$$
\tag{36}
(\Phi(T)f,g)=\int_{a-}^{b}\Phi(\lambda)\,d(E(\lambda)f,g).
$$
这是因为 $\left|\Phi(t)-\sum_{j=1}^{k}\Phi(\lambda_j)\bigl(\varphi_{\lambda_j}(t)-\varphi_{\lambda_{j-1}}(t)\bigr)-\Phi(\lambda_0)\varphi_{\lambda_0}(t)\right|<\delta'$，其中 $\delta'=\sup_{|t-t'|\leq\delta}|\Phi(t)-\Phi(t')|$；当 $\delta\to0$ 时，$\delta'\to0$。这一表示也推广到复值连续函数 $\Phi$（分别考察实部和虚部即可），以及递减点态连续函数列的极限函数 $\Phi$。

### 6.4 谱

若 Hilbert 空间 $H$ 上的有界算子 $S$ 是双射，且其逆 $S^{-1}$ 也是有界的，则称 $S$ 可逆。注意 $S^{-1}$ 满足 $S^{-1}S=SS^{-1}=I$。算子 $S$ 的谱记作 $\sigma(S)$，定义为使 $S-zI$ 不可逆的复数 $z$ 所成的集合。

**命题 6.8**：若 $T$ 是对称算子，则 $\sigma(T)$ 是由 (33) 给出的区间 $[a,b]$ 的闭子集。

注意，若 $z\notin[a,b]$，函数 $\Phi(t)=(t-z)^{-1}$ 在 $[a,b]$ 上连续，且 $\Phi(T)(T-zI)=(T-zI)\Phi(T)=I$，所以 $\Phi(T)$ 是 $T-zI$ 的逆。现在假设 $T_0=T-\lambda_0I$ 可逆。我们断言，当复数 $\epsilon$ 充分小时，$T_0-\epsilon I$ 也可逆。这将证明 $\sigma(T)$ 的补集是开集。事实上，
$T_0-\epsilon I=T_0(I-\epsilon T_0^{-1})$。原文接着称要形式上求 $(I-\epsilon T_0^{-1})$ 的逆，却列出级数
$$\sum_{n=0}^{\infty}\epsilon^n(T_0^{-1})^{n+1}.$$
这里原文将因子 $I-\epsilon T_0^{-1}$ 与整个算子 $T_0-\epsilon I$ 的逆混淆；所列级数实际是后者的 Neumann 级数，而 $(I-\epsilon T_0^{-1})^{-1}$ 的级数项应为 $\epsilon^n(T_0^{-1})^n$。以下范数估计按原文所列的算子逆级数进行：$\sum_{n=0}^{\infty}\|\epsilon^n(T_0^{-1})^{n+1}\|\leq\sum_{n=0}^{\infty}|\epsilon|^n\|T_0^{-1}\|^{n+1}$。
当 $|\epsilon|<\|T_0^{-1}\|^{-1}$ 时该级数收敛，其和的范数不超过
$$
\tag{37}
\frac{\|T_0^{-1}\|}{1-|\epsilon|\|T_0^{-1}\|}.
$$
原文在定义该逆算子的极限时，又在级数前多印了一个因子 $T_0^{-1}$，并将级数项写成 $\epsilon^n(T_0^{-1})^{n+1}$；按上面的展开，正确的式子是 $(T_0-\epsilon I)^{-1}=\lim_{N\to\infty}\sum_{n=0}^{N}\epsilon^n(T_0^{-1})^{n+1}$，容易验证它确实给出所需的逆算子。

最后一个断言将谱 $\sigma(T)$ 与谱族 $\{E(\lambda)\}$ 联系起来。

**命题 6.9**：对每个 $f\in H$，与 $F(\lambda)=(E(\lambda)f,f)$ 对应的 Lebesgue–Stieltjes 测度支撑于 $\sigma(T)$。

换言之，$F(\lambda)$ 在补集 $\sigma(T)^c$ 的每个开区间上都是常数。

为证此命题，取补集 $\sigma(T)^c$ 中的一个开区间 $J$，取 $x_0\in J$，并令 $J_0$ 为以 $x_0$ 为中心、长度 $2\epsilon$ 的子区间，其中按 Neumann 级数的条件取 $\epsilon<\|(T-x_0I)^{-1}\|^{-1}$。先注意，若 $z$ 的虚部非零，则 $(T-zI)^{-1}=\Phi_z(T)$，其中 $\Phi_z(t)=(t-z)^{-1}$。因此
 $(T-zI)^{-1}(T-\overline zI)^{-1}=\Psi_z(T)$，其中 $\Psi_z(t)=1/|t-z|^2$。
于是由 (37) 中的估计以及将 (36) 用于 $\Phi=\Psi_z$，得到
$$\int\frac{dF(\lambda)}{|\lambda-z|^2}\leq A',$$
只要 $z$ 是复数且 $|x_0-z|<\epsilon$。因此当 $x$ 为实数且 $|x_0-x|<\epsilon$ 时，同一不等式也成立。现在对 $x\in J_0$ 积分，并利用对每个 $\lambda\in J_0$ 都有 $\int_{J_0}\frac{dx}{|\lambda-x|^2}=\infty$，便得到 $\int_{J_0}dF(\lambda)=0$。原文在此将已定义的区间 $J_0$ 记作 $J_\epsilon$。因此 $F(\lambda)$ 在 $J_0$ 上为常数。由于 $x_0$ 是 $J$ 中任意一点，$F(\lambda)$ 在整个 $J$ 上为常数，命题得证。$\square$
