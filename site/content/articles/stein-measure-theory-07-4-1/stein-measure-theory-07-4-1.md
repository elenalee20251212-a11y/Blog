---
title: Real Analysis 第七章 4* 与 4.1 Radon 变换
date: 2026-10-20T23:35:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 49
---

# 7 Hausdorff 测度与分形

### 4* Besicovitch 集与正则性

先介绍一项令人惊讶的正则性性质：当 $d\geq3$ 时，$\mathbb R^d$ 中每个有限测度可测子集都具有此性质。正如我们将看到的，当 $d=2$ 时，相应现象不再成立，这是由于存在一个由 Besicovitch 发现的奇特集合。第 4.4 节将详细构造这类集合。

先固定一些记号。对球面 $S^{d-1}$ 上的每个单位向量 $\gamma$ 以及每个 $t\in\mathbb R$，考虑平面 $P_{t,\gamma}$。它是一个 $(d-1)$ 维仿射超平面，垂直于 $\gamma$，并且到原点的“有向距离”为 $t$。具体地，
$$P_{t,\gamma}=\{x\in\mathbb R^d:x\cdot\gamma=t\}.$$
注意，垂直于 $\gamma$ 且到原点距离为 $|t|$ 的平面有两个；这正是参数 $t$ 可以为正或负的原因。每个 $P_{t,\gamma}$ 上都有一个自然的 $(d-1)$ 维 Lebesgue 测度，记为 $m_{d-1}$。事实上，若将 $\gamma$ 补成 $\mathbb R^d$ 的一组标准正交基 $e_1,e_2,\ldots,e_{d-1},\gamma$，就可用相应坐标将任意 $x\in\mathbb R^d$ 写成
$$x=x_1e_1+x_2e_2+\cdots+x_{d-1}e_{d-1}+x_d\gamma.$$
将 $\mathbb R^d$ 视为 $\mathbb R^{d-1}\times\mathbb R$，其中 $(x_1,\ldots,x_{d-1})\in\mathbb R^{d-1}$、$x_d\in\mathbb R$，则 $P_{t,\gamma}$ 上的测度 $m_{d-1}$ 就是 $\mathbb R^{d-1}$ 上的 Lebesgue 测度。由于 Lebesgue 测度在旋转下不变，这一定义与所选的标准正交向量 $e_1,\ldots,e_{d-1}$ 无关。（见第二章问题 4 或第三章练习 26。）

有了这些准备，对每个 $E\subset\mathbb R^d$，定义由平面 $P_{t,\gamma}$ 截出的 $E$ 的切片为
$$E_{t,\gamma}=E\cap P_{t,\gamma}.$$
现在固定 $\gamma$，令 $t$ 变化，考察切片 $E_{t,\gamma}$，其中 $E$ 是可测集。（见图 12。）

![集合被平面切出的切片](images/第七章-图12-平面切片示意.png)

图 12：随着 $t$ 变化的切片 $E\cap P_{t,\gamma}$。

我们注意到，对几乎处处的 $t$，集合 $E_{t,\gamma}$ 是 $m_{d-1}$ 可测的，而且 $m_{d-1}(E_{t,\gamma})$ 是 $t$ 的可测函数。这直接由 Fubini 定理以及上述分解 $\mathbb R^d=\mathbb R^{d-1}\times\mathbb R$ 得出。事实上，只要方向 $\gamma$ 预先固定，关于函数 $t\mapsto m_{d-1}(E_{t,\gamma})$ 一般就不能再断言更多性质。

然而，当 $d\geq3$ 时，对“大多数” $\gamma$，这个函数的性质会有显著不同。这由以下定理给出。

**定理 4.1**：设 $E$ 是 $\mathbb R^d$ 中的有限测度集，且 $d\geq3$。则对几乎每个 $\gamma\in S^{d-1}$：

(i) 对所有 $t\in\mathbb R$，$E_{t,\gamma}$ 都是可测的。

(ii) $m_{d-1}(E_{t,\gamma})$ 是 $t\in\mathbb R$ 的连续函数。

此外，由 $\mu(t,\gamma)=m_{d-1}(E_{t,\gamma})$ 定义的 $t$ 的函数，对任意 $0<\alpha<1/2$ 都满足指数为 $\alpha$ 的 Lipschitz 条件。

此处“几乎处处”是相对于 $S^{d-1}$ 上的自然测度 $d\sigma$ 而言的；这一测度来自上一册第六章第 3.2 节的极坐标积分公式。回忆，若存在常数 $A$ 使得
$$|f(t_1)-f(t_2)|\leq A|t_1-t_2|^\alpha,$$
则称函数 $f$ 满足指数为 $\alpha$ 的 Lipschitz 条件。

性质 (i) 的一个重要含义是：对几乎每个 $\gamma$，所有参数 $t$ 对应的切片 $E_{t,\gamma}$ 都可测。特别地，有如下推论。

**推论 4.2**：设 $E$ 是 $\mathbb R^d$ 中的零测集，且 $d\geq3$。则对几乎每个 $\gamma\in S^{d-1}$，所有 $t\in\mathbb R$ 对应的切片 $E_{t,\gamma}$ 都是零测的。

当 $d=2$ 时不存在类似结论，这是由于 Besicovitch 集（也称为“Kakeya 集”）的存在。它定义为满足下述定理三项条件的集合。

**定理 4.3**：存在 $\mathbb R^2$ 中的集合 $B$，使得：

(i) $B$ 是紧集；

(ii) $B$ 的 Lebesgue 测度为 $0$；

(iii) $B$ 包含每一条单位线段的某个平移。

注意，取 $F=B$ 且 $\gamma\in S^1$，则对某个 $t_0$，有 $m_1(F\cap P_{t_0,\gamma})\geq1$。若 $m_1(F\cap P_{t,\gamma})$ 关于 $t$ 连续，则在包含 $t_0$ 的某个 $t$ 区间上，这个测度都严格为正。于是由 Fubini 定理可得 $m_2(F)>0$，产生矛盾。这说明定理 4.1 在 $d=2$ 时的对应结论不成立。

尽管集合 $B$ 的二维测度为零，但不能把这一结论加强为其 $\alpha$ 维 Hausdorff 测度为零（$\alpha<2$）。

**定理 4.4**：设 $F$ 是满足定理 4.3 的性质 (i) 和 (iii) 的任意集合，则 $F$ 的 Hausdorff 维数为 $2$。

### 4.1 Radon 变换

定理 4.1 和 4.4 将通过分析 Radon 变换 $R$ 的正则性推出。该算子出现在分析学中的许多问题里，并已在第一册第六章讨论过。

对 $\mathbb R^d$ 上适当的函数 $f$，定义 $f$ 的 Radon 变换为
$$R(f)(t,\gamma)=\int_{P_{t,\gamma}}f.$$
积分是在平面 $P_{t,\gamma}$ 上相对于前面定义的测度 $m_{d-1}$ 进行的。先作如下简单观察：

1. 若 $f$ 连续且有紧支集，则 $f$ 在每个平面 $P_{t,\gamma}$ 上当然可积，因此对所有 $(t,\gamma)\in\mathbb R\times S^{d-1}$，$R(f)(t,\gamma)$ 都有定义。此外，它是 $(t,\gamma)$ 的连续函数，并且关于变量 $t$ 有紧支集。

2. 若 $f$ 仅为 Lebesgue 可积函数，则对某些 $(t,\gamma)$，$f$ 在 $P_{t,\gamma}$ 上可能既不可测也不可积，因此这些 $(t,\gamma)$ 处的 $R(f)(t,\gamma)$ 没有定义。

3. 若 $f$ 是集合 $E$ 的示性函数，即 $f=\chi_E$，则只要 $E_{t,\gamma}$ 可测，就有 $R(f)(t,\gamma)=m_{d-1}(E_{t,\gamma})$。

正是最后一条性质将 Radon 变换与我们的问题联系起来。这里的关键估计涉及一个极大“Radon 变换”
$$R^*(f)(\gamma)=\sup_{t\in\mathbb R}|R(f)(t,\gamma)|,$$
以及相应的表达式，用来控制 $R(f)(t,\gamma)$ 关于 $t$ 的 Lipschitz 性质。分析中的一个基本事实是，随着底层空间维数增加，Radon 变换的正则性实际上会提高。

**定理 4.5**：设 $f$ 是 $\mathbb R^d$ 上的连续紧支集函数，且 $d\geq3$。则
$$\tag{2}\int_{S^{d-1}}R^*(f)(\gamma)\,d\sigma(\gamma)\leq c\bigl[\|f\|_{L^1(\mathbb R^d)}+\|f\|_{L^2(\mathbb R^d)}\bigr],$$
其中常数 $c>0$ 与 $f$ 无关。

这类不等式是典型的“先验”估计：先在函数具有一定正则性的假设下证明，再通过极限论证推广到 $f\in L^1\cap L^2$ 的一般情形。我们说明一下 (2) 中同时出现 $L^1$ 范数和 $L^2$ 范数的原因。$L^2$ 范数提供了证明所需的关键局部控制。（见练习 27。）然而，如果不对 $f$ 施加某种整体限制，函数 $f$ 可能在任何平面 $P_{t,\gamma}$ 上都不可积；例如 $f(x)=1/(1+|x|^{d-1})$ 就有此情形。注意，当 $d\geq3$ 时，此函数属于 $L^2(\mathbb R^d)$，但不属于 $L^1(\mathbb R^d)$。

定理 4.5 的证明实际上给出一个本质上更强的结果，可表述如下。

**推论 4.6**：设 $f$ 是 $\mathbb R^d$ 上的连续紧支集函数，且 $d\geq3$。对任意 $0<\alpha<1/2$，将不等式 (2) 中的 $R^*(f)(\gamma)$ 换成下式后，所得不等式仍成立：
$$\tag{3}\sup_{t_1\ne t_2}\frac{|R(f)(t_1,\gamma)-R(f)(t_2,\gamma)|}{|t_1-t_2|^\alpha}.$$

定理的证明依赖于 Radon 变换与 Fourier 变换之间的相互作用。固定 $\gamma\in S^{d-1}$，令 $\widehat R(f)(\lambda,\gamma)$ 表示 $R(f)(t,\gamma)$ 关于变量 $t$ 的 Fourier 变换：
$$\widehat R(f)(\lambda,\gamma)=\int_{-\infty}^{\infty}R(f)(t,\gamma)e^{-2\pi i\lambda t}\,dt.$$
特别地，我们用 $\lambda\in\mathbb R$ 表示 $t$ 的对偶变量。再将 $f$ 视为 $\mathbb R^d$ 上的函数，并记其 Fourier 变换为 $\widehat f$，即
$$\widehat f(\xi)=\int_{\mathbb R^d}f(x)e^{-2\pi i x\cdot\xi}\,dx.$$

**引理 4.7**：若 $f$ 连续且有紧支集，则对每个 $\gamma\in S^{d-1}$，都有
$$\widehat R(f)(\lambda,\gamma)=\widehat f(\lambda\gamma).$$
右端就是 $f$ 的 Fourier 变换在点 $\lambda\gamma$ 处的取值。

*证明*：对每个单位向量 $\gamma$，使用前面描述的适配坐标系：令 $\gamma$ 与 $x_d$ 方向重合。于是可写 $x\in\mathbb R^d$ 为 $x=(u,t)$，其中 $u\in\mathbb R^{d-1}$、$t\in\mathbb R$，且 $x\cdot\gamma=t=x_d$、$u=(x_1,\ldots,x_{d-1})$。此外，
$$\int_{P_{t,\gamma}}f=\int_{\mathbb R^{d-1}}f(u,t)\,du,$$
由 Fubini 定理，
$$\int_{\mathbb R^d}f(x)\,dx=\int_{-\infty}^{\infty}\left(\int_{P_{t,\gamma}}f\right)dt.$$
将 $f(x)e^{-2\pi i x\cdot(\lambda\gamma)}$ 代入上式，得到
$$\begin{aligned}\widehat f(\lambda\gamma)&=\int_{\mathbb R^d}f(x)e^{-2\pi i x\cdot(\lambda\gamma)}\,dx=\int_{-\infty}^{\infty}\left(\int_{\mathbb R^{d-1}}f(u,t)\,du\right)e^{-2\pi i\lambda t}\,dt\\&=\int_{-\infty}^{\infty}\left(\int_{P_{t,\gamma}}f\right)e^{-2\pi i\lambda t}\,dt.\end{aligned}$$
因此 $\widehat f(\lambda\gamma)=\widehat R(f)(\lambda,\gamma)$，引理得证。$\square$

**引理 4.8**：若 $f$ 连续且有紧支集，则
$$\int_{S^{d-1}}\left(\int_{-\infty}^{\infty}|\widehat R(f)(\lambda,\gamma)|^2|\lambda|^{d-1}\,d\lambda\right)d\sigma(\gamma)=2\int_{\mathbb R^d}|f(x)|^2\,dx.$$

注意关键所在：$d$ 越大，当 $|\lambda|$ 趋于无穷时，因子 $|\lambda|^{d-1}$ 越大。因此维数越高，$\widehat R(f)(\lambda,\gamma)$ 的衰减越好，Radon 变换 $R(f)(t,\gamma)$ 关于 $t$ 的正则性也越好。

*证明*：第五章的 Plancherel 公式保证
$$2\int_{\mathbb R^d}|f(x)|^2\,dx=2\int_{\mathbb R^d}|\widehat f(\xi)|^2\,d\xi.$$
作极坐标变换 $\xi=\lambda\gamma$，其中 $\lambda>0$、$\gamma\in S^{d-1}$，得
$$2\int_{\mathbb R^d}|\widehat f(\xi)|^2\,d\xi=2\int_{S^{d-1}}\int_0^\infty|\widehat f(\lambda\gamma)|^2\lambda^{d-1}\,d\lambda\,d\sigma(\gamma).$$
作简单的变量替换，并利用 $\gamma\mapsto-\gamma$ 保持球面测度，可得
$$\int_{S^{d-1}}\int_0^\infty|\widehat f(\lambda\gamma)|^2\lambda^{d-1}\,d\lambda\,d\sigma(\gamma)=\int_{S^{d-1}}\int_{-\infty}^0|\widehat f(\lambda\gamma)|^2|\lambda|^{d-1}\,d\lambda\,d\sigma(\gamma).$$
结合引理 4.7 即得结论。$\square$

证明定理 4.5 的最后一个要素如下。

**引理 4.9**：设
$$F(t)=\int_{-\infty}^{\infty}\widehat F(\lambda)e^{2\pi i\lambda t}\,d\lambda,$$
其中
$$\sup_{\lambda\in\mathbb R}|\widehat F(\lambda)|\leq A,\qquad \int_{-\infty}^{\infty}|\widehat F(\lambda)|^2|\lambda|^{d-1}\,d\lambda\leq B^2.$$
则
$$\tag{4}\sup_{t\in\mathbb R}|F(t)|\leq c(A+B).$$
此外，若 $0<\alpha<1/2$，则对所有 $t_1,t_2$，
$$\tag{5}|F(t_1)-F(t_2)|\leq c_\alpha|t_1-t_2|^\alpha(A+B).$$

*证明*：将 $|\lambda|\leq1$ 与 $|\lambda|>1$ 两种情形分别处理，即可得到第一个不等式。写成
$$F(t)=\int_{|\lambda|\leq1}\widehat F(\lambda)e^{2\pi i\lambda t}\,d\lambda+\int_{|\lambda|>1}\widehat F(\lambda)e^{2\pi i\lambda t}\,d\lambda.$$
第一项显然由 $cA$ 控制。为了估计第二项，只须估计 $\int_{|\lambda|>1}|\widehat F(\lambda)|\,d\lambda$。由 Cauchy–Schwarz 不等式，
$$\begin{aligned}\int_{|\lambda|>1}|\widehat F(\lambda)|\,d\lambda&\leq\left(\int_{|\lambda|>1}|\widehat F(\lambda)|^2|\lambda|^{d-1}\,d\lambda\right)^{1/2}\left(\int_{|\lambda|>1}|\lambda|^{-d+1}\,d\lambda\right)^{1/2}\\&\leq cB.\end{aligned}$$
最后一个积分收敛当且仅当 $-d+1<-1$，这等价于 $d>2$，即 $d\geq3$，正是我们的假设。因此 $|F(t)|\leq c(A+B)$，所需结论成立。

为证明 Lipschitz 连续性，先注意到
$$F(t_1)-F(t_2)=\int_{-\infty}^{\infty}\widehat F(\lambda)\bigl[e^{2\pi i\lambda t_1}-e^{2\pi i\lambda t_2}\bigr]d\lambda.$$
利用不等式 $|e^{ix}-1|\leq|x|$（复平面上 $e^{ix}$ 与 $1$ 之间的距离不超过单位圆上连接这两点的圆弧长度）以及 $|e^{ix}-1|\leq2$，可得对 $0\leq\alpha<1$ 有
$$|e^{2\pi i\lambda t_1}-e^{2\pi i\lambda t_2}|\leq c|t_1-t_2|^\alpha|\lambda|^\alpha.$$
于是将 $F(t_1)-F(t_2)$ 分成两个积分。$|\lambda|\leq1$ 上的积分显然由 $cA|t_1-t_2|^\alpha$ 控制。$|\lambda|>1$ 上的积分至多为
$$|t_1-t_2|^\alpha\int_{|\lambda|>1}|\widehat F(\lambda)||\lambda|^\alpha\,d\lambda.$$
再次应用 Cauchy–Schwarz 不等式，后一个积分被下式控制：
$$\begin{aligned}\left(\int_{|\lambda|>1}|\widehat F(\lambda)|^2|\lambda|^{d-1}\,d\lambda\right)^{1/2}\left(\int_{|\lambda|>1}|\lambda|^{-d+1+2\alpha}\,d\lambda\right)^{1/2}\leq c_\alpha B,\end{aligned}$$
因为第二个积分在 $-d+1+2\alpha<-1$ 时有限，而当 $d\geq3$、$\alpha<1/2$ 时该条件成立。引理得证。$\square$

现在汇集上述结果来证明定理。对每个 $\gamma\in S^{d-1}$，令 $F(t)=R(f)(t,\gamma)$。按此定义，$\sup_{t\in\mathbb R}|F(t)|=R^*(f)(\gamma)$。再令
$$A(\gamma)=\sup_\lambda|\widehat F(\lambda)|,\qquad B^2(\gamma)=\int_{-\infty}^{\infty}|\widehat F(\lambda)|^2|\lambda|^{d-1}\,d\lambda.$$
由 (4)，
$$\sup_{t\in\mathbb R}|F(t)|\leq c(A(\gamma)+B(\gamma)).$$
另一方面，由 $\widehat F(\lambda)=\widehat f(\lambda\gamma)$ 可知 $A(\gamma)\leq\|f\|_{L^1(\mathbb R^d)}$。因此
$$|R^*(f)(\gamma)|^2\leq c(A(\gamma)^2+B(\gamma)^2),$$
从而由引理 4.8，
$$\int_{S^{d-1}}|R^*(f)(\gamma)|^2\,d\sigma(\gamma)\leq c\bigl(\|f\|_{L^1(\mathbb R^d)}^2+\|f\|_{L^2(\mathbb R^d)}^2\bigr),$$
因为 $\int_{S^{d-1}}B^2(\gamma)\,d\sigma(\gamma)=2\|f\|_{L^2}^2$。再对球面上的积分应用 Cauchy–Schwarz 不等式，得到
$$\int_{S^{d-1}}R^*(f)(\gamma)\,d\sigma(\gamma)\leq c\bigl(\|f\|_{L^1(\mathbb R^d)}+\|f\|_{L^2(\mathbb R^d)}\bigr).$$

我们所用的恒等式 $R(f)(t,\gamma)=\int_{-\infty}^{\infty}\widehat F(\lambda)e^{2\pi i\lambda t}\,d\lambda$，其中 $F(t)=R(f)(t,\gamma)$，对几乎每个 $\gamma\in S^{d-1}$ 都有根据：由第二章定理 4.2 的 Fourier 反演结果，且我们已经看到对几乎处处的 $\gamma$，$A(\gamma)$ 和 $B(\gamma)$ 都有限，故 $\widehat F$ 可积。定理得证。将 (4) 换为 (5)，同样可证推论。$\square$

现在回到平面情形，看看能从以上分析中得到什么信息。当 $d=2$ 时，不等式 (2) 本身不成立。不过它的一个变形成立，并将在定理 4.4 的证明中使用。

若 $f\in L^1(\mathbb R^d)$，定义
$$R_\delta(f)(t,\gamma)=\frac1{2\delta}\int_{t-\delta}^{t+\delta}R(f)(s,\gamma)\,ds=\frac1{2\delta}\int_{t-\delta\leq x\cdot\gamma\leq t+\delta}f(x)\,dx.$$
在 $R_\delta(f)(t,\gamma)$ 的定义中，我们是在围绕平面 $P_{t,\gamma}$、宽度为 $2\delta$ 的小“条带”上对函数 $f$ 积分。因此 $R_\delta$ 是 Radon 变换的平均。令
$$R^*_\delta(f)(\gamma)=\sup_{t\in\mathbb R}|R_\delta(f)(t,\gamma)|.$$

**定理 4.10**：若 $f$ 连续且有紧支集，则当 $0<\delta\leq1/2$ 时，
$$\int_{S^1}R^*_\delta(f)(\gamma)\,d\sigma(\gamma)\leq c\bigl(\log(1/\delta)\bigr)^{1/2}\bigl(\|f\|_{L^1(\mathbb R^2)}+\|f\|_{L^2(\mathbb R^2)}\bigr).$$

此处采用定理 4.5 证明中的同一论证，但需要引理 4.9 的一个变形。更确切地，令
$$F_\delta(t)=\int_{-\infty}^{\infty}\widehat F(\lambda)\left(\frac{e^{2\pi i(t+\delta)\lambda}-e^{2\pi i(t-\delta)\lambda}}{2\pi i\lambda(2\delta)}\right)d\lambda,$$
并假设
$$\sup_\lambda|\widehat F(\lambda)|\leq A,\qquad \int_{-\infty}^{\infty}|\widehat F(\lambda)|^2|\lambda|\,d\lambda\leq B.$$
（原文在此把加权平方积分的上界记为 $B$，而后续 Cauchy–Schwarz 估计使用其平方根作为 $B$；记号不一致，照原文保留，见工作日志。）我们断言
$$\tag{6}\sup_t|F_\delta(t)|\leq c\bigl(\log(1/\delta)\bigr)^{1/2}(A+B).$$

事实上，利用 $|\sin x/x|\leq1$，可知在 $F_\delta(t)$ 的定义中，$|\lambda|\leq1$ 上的积分由 $cA$ 控制。$|\lambda|>1$ 上的积分可以拆开，并由下式之和控制：
$$\int_{1<|\lambda|\leq1/\delta}|\widehat F(\lambda)|\,d\lambda+\frac c\delta\int_{1/\delta\leq|\lambda|}|\widehat F(\lambda)||\lambda|^{-1}\,d\lambda.$$
第一个积分可由 Cauchy–Schwarz 不等式估计如下：
$$\begin{aligned}\int_{1<|\lambda|\leq1/\delta}|\widehat F(\lambda)|\,d\lambda&\leq c\left(\int_{1<|\lambda|\leq1/\delta}|\widehat F(\lambda)|^2|\lambda|\,d\lambda\right)^{1/2}\left(\int_{1<|\lambda|\leq1/\delta}|\lambda|^{-1}\,d\lambda\right)^{1/2}\\&\leq cB\bigl(\log(1/\delta)\bigr)^{1/2}.\end{aligned}$$
最后还注意到
$$\begin{aligned}\frac c\delta\int_{1/\delta\leq|\lambda|}|\widehat F(\lambda)||\lambda|^{-1}\,d\lambda&\leq c\left(\int_{1/\delta\leq|\lambda|}|\widehat F(\lambda)|^2|\lambda|\,d\lambda\right)^{1/2}\frac1\delta\left(\int_{1/\delta\leq|\lambda|}|\lambda|^{-3}\,d\lambda\right)^{1/2}\\&\leq cB.\end{aligned}$$
这就建立了 (6)，从而定理得证。$\square$
