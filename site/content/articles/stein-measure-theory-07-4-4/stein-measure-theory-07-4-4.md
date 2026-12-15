---
title: Real Analysis 第七章 4.4 Besicovitch 集的构造
date: 2026-10-20T23:59:00.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 51
---

# 7 Hausdorff 测度与分形

### 4.4 Besicovitch 集的构造

构造 Besicovitch 集的方法有许多种。这里介绍的构造涉及自复制集的概念，这一思想贯穿本章的许多讨论。

考虑第一章练习 3 中定义的、每次删去比例为 $1/2$ 的中间开区间所得的 Cantor 集 $C_{1/2}$，为简便起见仍记为 $C$。注意，
$$C=\bigcap_{k=0}^{\infty}C_k,$$
其中 $C_0=[0,1]$；$C_k$ 是由 $2^k$ 个长度为 $4^{-k}$ 的闭区间组成的并，这些区间由从 $C_{k-1}$ 中删去 $2^{k-1}$ 个居中的、长度为 $\frac12\,4^{-k+1}$ 的开区间得到。集合 $C$ 也可表示为 $[0,1]$ 中所有形如
$$x=\sum_{k=1}^{\infty}\frac{\epsilon_k}{4^k},\qquad \epsilon_k\in\{0,3\}$$
的点组成的集合。

现在在平面 $\mathbb R^2=\{(x,y)\}$ 的 $x$ 轴上放置 $C$ 的一个副本，并在直线 $y=1$ 上放置 $\frac12C$ 的一个副本。也就是说，令
$$E_0=\{(x,y):x\in C,\ y=0\},\qquad E_1=\{(x,y):2x\in C,\ y=1\}.$$
起核心作用的集合 $F$ 定义为所有连接 $E_0$ 中一点与 $E_1$ 中一点的线段之并。（见图 13。）

![连接 $E_0$ 与 $E_1$ 中点的线段](images/第七章-图13-E0与E1间的线段.png)

图 13：连接 $E_0$ 与 $E_1$ 中点的若干线段。

**定理 4.12**：集合 $F$ 是紧集，且二维测度为零。对每个斜率 $s\notin(-1,2)$，$F$ 都包含一条斜率为 $s$ 的单位线段的某个平移。

定理一旦证明，我们的任务便完成了。事实上，$F$ 的有限个旋转之并包含所有斜率的单位线段，因此该集合就是一个 Besicovitch 集。

证明 $F$ 的所需性质，归结为证明关于集合 $C+\lambda C$（$\lambda>0$）的以下两个看似矛盾的事实。这里
$$C+\lambda C=\{x_1+\lambda x_2:x_1\in C,\ x_2\in C\}.$$

* 对几乎处处的 $\lambda$，$C+\lambda C$ 的一维测度为零。

* $C+\frac12C$ 是区间 $[0,3/2]$。

先看这两个断言如何推出定理。集合 $E_0$ 与 $E_1$ 都是紧集，而 $F$ 是连续映射 $(p,q,t)\mapsto(1-t)p+tq$ 在紧集 $E_0\times E_1\times[0,1]$ 上的像，故 $F$ 紧（原文此处仅提到 $E_0,E_1$ 闭，省略了连续像紧集的论证）。其次，当 $0<y<1$ 时，集合 $F$ 的切片 $F^y$ 恰为
$$F^y=(1-y)C+\frac y2C.$$
这是将 $C+\lambda C$（其中 $\lambda=y/(2(1-y))$）按比例 $1-y$ 缩放所得。因此，只要 $C+\lambda C$ 的测度为零，$F^y$ 的测度也为零。此外，在映射 $y\mapsto\lambda$ 下，$(0,\infty)$ 中的零测集对应于 $(0,1)$ 中的零测集。（例如可见第一章练习 8 或第六章问题 1。）于是由第一个断言和 Fubini 定理可知，$F$ 的二维测度为零。

最后，连接点 $(x_0,0)$ 与 $(x_1,1)$ 的线段斜率为 $s=1/(x_1-x_0)$。若 $x_1\in C/2$ 且 $x_0\in C$，就能实现该斜率；也就是说，只要 $1/s\in C/2-C$ 即可。然而，由明显的对称性 $C=1-C$，条件可改写为 $1/s\in C/2+C-1$。根据第二个断言，这等价于 $1/s\in[-1,1/2]$，亦即 $s\notin(-1,2)$。

因此，只剩下证明上述两个断言。第二个断言几乎是显然的。事实上，
$$\frac23\left(C+\frac12C\right)=\frac23C+\frac13C,$$
右边由所有形如
$$x=\sum_{k=1}^{\infty}\left(\frac{2\epsilon_k}{3}+\frac{\epsilon'_k}{3}\right)4^{-k},\qquad \epsilon_k,\epsilon'_k\in\{0,3\}$$
的点组成。由于 $\frac{2\epsilon_k}{3}+\frac{\epsilon'_k}{3}$ 可取 $0,1,2,3$ 中任一值，故 $\frac23(C+\frac12C)=[0,1]$，从而 $C+\frac12C=[0,3/2]$。

#### 证明对几乎处处的 $\lambda$，$m(C+\lambda C)=0$

下面证明主要结论：对几乎处处的 $\lambda$，$C+\lambda C$ 的测度为零。证明利用集合 $C$ 与 $C+\lambda C$ 的自复制性质。

我们知道 $C=C_1\cup C_2$，其中 $C_1$ 与 $C_2$ 是两个相似副本，其相似比例为 $1/4$，且
$$C_1=\frac14C,\qquad C_2=\frac14C+\frac34.$$
因此 $C_1\subset[0,1/4]$、$C_2\subset[3/4,1]$。将 $C$ 的这种分解迭代 $\ell$ 次，即到达第 $\ell$ 代，可写为
$$\tag{7}C=\bigcup_{1\leq j\leq2^\ell}C_j^\ell,$$
其中 $C_1^\ell=(1/4)^\ell C$，而每个 $C_j^\ell$ 都是 $C_1^\ell$ 的一个平移。

类似地，考虑集合
$$K(\lambda)=C+\lambda C.$$
若不致混淆，下文略去 $\lambda$，写作 $K(\lambda)=K$。由定义，
$$K=K_1\cup K_2\cup K_3\cup K_4,$$
其中
$$K_1=C_1+\lambda C_1,\quad K_2=C_1+\lambda C_2,\quad K_3=C_2+\lambda C_1,\quad K_4=C_2+\lambda C_2.$$
将此分解按照 (7) 迭代，得到
$$\tag{8}K=\bigcup_{1\leq i\leq4^\ell}K_i^\ell,$$
其中每个 $K_i^\ell$ 都等于某一对指标对应的 $C_{j_1}^\ell+\lambda C_{j_2}^\ell$。事实上，指标 $i$（$1\leq i\leq4^\ell$）与指标对 $(j_1,j_2)$（$1\leq j_1,j_2\leq2^\ell$）之间构成双射。注意，每个 $K_i^\ell$ 都是 $K_1^\ell$ 的平移，也都是由比例 $4^{-\ell}$ 的相似变换作用于 $K$ 得到的。

又由 $C=\frac14C\cup(\frac14C+\frac34)$，有
$$\begin{aligned}K(\lambda)&=C+\lambda C=\left(C+\frac\lambda4C\right)\cup\left(C+\frac\lambda4C+\frac{3\lambda}4\right)\\&=K(\lambda/4)\cup\bigl(K(\lambda/4)+3\lambda/4\bigr).\end{aligned}$$
因此，$K(\lambda)$ 测度为零当且仅当 $K(\lambda/4)$ 测度为零。所以只须证明对几乎处处的 $\lambda\in[1,4]$，$K(\lambda)$ 测度为零。

完成这些准备后，先注意到对某些特殊的 $\lambda$，我们可以立即得到 $m(K(\lambda))=0$；这些 $\lambda$ 满足如下重合条件：对某个 $\ell$，存在 $i\ne i'$ 使得
$$K_i^\ell(\lambda)=K_{i'}^\ell(\lambda).$$
事实上，若发生这种重合，由 (8) 可知
$$m(K(\lambda))\leq\sum_{\substack{1\leq i\leq4^\ell\\i\ne i'}}m(K_i^\ell(\lambda))=(4^\ell-1)4^{-\ell}m(K(\lambda)),$$
从而 $m(K(\lambda))=0$。

下面的关键思想是，从定量意义上说，发生这种重合的 $\lambda$ 相对于 $\ell$ 的尺度是“稠密的”。更确切地说，有如下结论。

**命题 4.13**：设给定 $\lambda_0$ 和 $\ell$，其中 $1\leq\lambda_0\leq4$，且 $\ell$ 是正整数。则存在 $\lambda$ 以及一对 $i\ne i'$，使得
$$\tag{9}K_i^\ell(\lambda)=K_{i'}^\ell(\lambda),\qquad |\lambda-\lambda_0|\leq c4^{-\ell}.$$
这里常数 $c$ 与 $\lambda_0$ 和 $\ell$ 无关。

证明建立在以下观察之上。

**引理 4.14**：对每个 $\lambda_0$，存在一对指标 $1\leq i_1,i_2\leq4$，$i_1\ne i_2$，使得 $K_{i_1}(\lambda_0)$ 与 $K_{i_2}(\lambda_0)$ 相交。

*证明*：事实上，若 $K_i$（$1\leq i\leq4$）两两不交，则当 $\delta$ 充分小时，$K_i^\delta$ 也两两不交。这里记 $F^\delta$ 为到 $F$ 的距离小于 $\delta$ 的点组成的集合。（见第一章引理 3.1。）然而，$K^\delta=\bigcup_{i=1}^4K_i^\delta$，并且由相似性可知 $m(K^{4\delta})=4m(K_i^\delta)$。因此，由 $K_i^\delta$ 两两不交可得 $m(K^\delta)=m(K^{4\delta})$，产生矛盾，因为 $K^{4\delta}-K^\delta$ 包含一个开球（半径为 $3\delta/2$）。引理得证。$\square$

现在对给定的 $\lambda_0$ 应用该引理，并写成
$$K_{i_1}=C_{\mu_1}+\lambda_0C_{\nu_1},\qquad K_{i_2}=C_{\mu_2}+\lambda_0C_{\nu_2},$$
其中 $\mu$ 与 $\nu$ 的下标均为 $1$ 或 $2$。由于 $i_1\ne i_2$，有 $\mu_1\ne\mu_2$ 或 $\nu_1\ne\nu_2$（也可能两者均不相等）。暂且假设 $\nu_1\ne\nu_2$。

$K_{i_1}(\lambda_0)$ 与 $K_{i_2}(\lambda_0)$ 相交，意味着存在两对数 $(a,b)$ 与 $(a',b')$，其中 $a\in C_{\mu_1}$、$b\in C_{\nu_1}$、$a'\in C_{\mu_2}$、$b'\in C_{\nu_2}$，并且
$$\tag{10}a+\lambda_0b=a'+\lambda_0b'.$$
注意，由 $\nu_1\ne\nu_2$ 可知 $|b-b'|\geq1/2$。再考察第 $\ell$ 代，由 (7) 可知存在指标 $1\leq j_1,j_2,j'_1,j'_2\leq2^\ell$，使得 $a\in C_{j_1}^\ell\subset C_{\mu_1}$、$b\in C_{j_2}^\ell\subset C_{\nu_1}$、$a'\in C_{j'_1}^\ell\subset C_{\mu_2}$、$b'\in C_{j'_2}^\ell\subset C_{\nu_2}$。还注意到上述集合互为平移，即
$$C_{j_1}^\ell=C_{j'_1}^\ell+\tau_1,\qquad C_{j_2}^\ell=C_{j'_2}^\ell+\tau_2,$$
且 $|\tau_k|\leq1$。因此，若 $i$ 和 $i'$ 分别对应指标对 $(j_1,j_2)$ 和 $(j'_1,j'_2)$，则
$$\tag{11}K_i^\ell(\lambda)=K_{i'}^\ell(\lambda)+\tau(\lambda),\qquad \tau(\lambda)=\tau_1+\lambda\tau_2.$$

现在令 $(A,B)$ 为 $(a',b')$ 经上述平移后对应的一对点，即
$$\tag{12}A=a'+\tau_1,\qquad B=b'+\tau_2.$$
我们断言存在一个 $\bar\lambda$，使得
$$\tag{13}A+\bar\lambda B=a'+\bar\lambda b'.$$
事实上，由 (12)，$B\in C_{j_2}^\ell\subset C_{\nu_1}$，而 $b'\in C_{j'_2}^\ell\subset C_{\nu_2}$。因此，由 $\nu_1\ne\nu_2$ 可知 $|B-b'|\geq1/2$。于是可取
$$\bar\lambda=\frac{A-a'}{b'-B}$$
来解 (13)。将此式与 (10) 比较，得到 $\lambda_0=(a-a')/(b'-b)$。此外，由于 $A$ 和 $a$ 都属于 $C_{j_1}^\ell$，而 $B$ 和 $b$ 都属于 $C_{j_2}^\ell$，有 $|A-a|\leq4^{-\ell}$、$|B-b|\leq4^{-\ell}$。因此
$$\tag{14}|\bar\lambda-\lambda_0|\leq c4^{-\ell}.$$

显然，(12) 和 (13) 蕴含 $\tau(\bar\lambda)=\tau_1+\bar\lambda\tau_2=0$。结合 (11)，便得到所需重合。因此，在此前的假设 $\nu_1\ne\nu_2$ 下，命题得证。

若 $\mu_1\ne\mu_2$，则将 $\lambda_0$ 换成 $\lambda_0^{-1}$，便可化归到 $\nu_1\ne\nu_2$ 的情形。注意，$K_i^\ell(\lambda_0)=K_{i'}^\ell(\lambda_0)$ 当且仅当
$$C_{j_1}^\ell+\lambda_0C_{j_2}^\ell=C_{j'_1}^\ell+\lambda_0C_{j'_2}^\ell,$$
这等价于
$$C_{j_2}^\ell+\lambda_0^{-1}C_{j_1}^\ell=C_{j'_2}^\ell+\lambda_0^{-1}C_{j'_1}^\ell.$$
这样便可化归到 $\mu_1\ne\mu_2$ 的情形，因为 $C_{j_1}^\ell\subset C_{\mu_1}$、$C_{j'_1}^\ell\subset C_{\mu_2}$。这里 $1\leq\lambda_0\leq4$ 蕴含 $\lambda_0^{-1}\leq1$，保证 (9) 中的常数 $c$ 可取为与 $\lambda_0$ 无关。命题得证。$\square$

注意，作为推论，在发生重合 (9) 的点 $\bar\lambda$ 附近，有如下结论：若
$$|\lambda-\bar\lambda|\leq\epsilon4^{-\ell},$$
则
$$\tag{15}K_i^\ell(\lambda)=K_{i'}^\ell(\lambda)+\tau(\lambda),\qquad |\tau(\lambda)|\leq\epsilon4^{-\ell}.$$
事实上，这是 (11) 与下述观察的结合：
$$|\tau(\lambda)|=|\tau(\lambda)-\tau(\bar\lambda)|\leq|\lambda-\bar\lambda|,$$
因为 $\tau(\lambda)=\tau_1+\lambda\tau_2$ 且 $|\tau_2|\leq1$。

断言 (15) 还可进一步强化：

存在一个满测集 $\Lambda$，使得每当给定 $\lambda\in\Lambda$ 和 $\epsilon>0$ 时，都存在 $\ell$ 及一对指标 $i,i'$，使得 (15) 成立。这里“满测”意指其补集为零测集。事实上，对固定的 $\epsilon>0$，令 $\Lambda_\epsilon$ 表示所有满足 (15) 的 $\lambda$ 所成的集合，其中 (15) 对某些 $\ell,i,i'$ 成立。对任意长度不超过 $1$ 的区间 $I$，由 (9) 和 (15) 可得
$$m(\Lambda_\epsilon\cap I)\geq\epsilon4^{-\ell}\geq c^{-1}\epsilon m(I).$$
于是 $\Lambda_\epsilon^c$ 没有 Lebesgue 密度点，故 $\Lambda_\epsilon^c$ 是零测集，因而 $\Lambda_\epsilon$ 是满测集。（见第三章推论 1.5。）取 $\Lambda=\bigcap_{n=1}^{\infty}\Lambda_{1/n}$。由于 $\Lambda_\epsilon$ 随 $\epsilon$ 减小而递减，$\Lambda$ 也为满测集，且具有所述性质。

最后，只须证明对每个 $\lambda\in\Lambda$ 都有 $m(K(\lambda))=0$，定理便得证。反设 $m(K(\lambda))>0$。再次利用密度点论证可知，对任意 $0<\delta<1$，存在一个非空开区间 $I$，使得
$$m(K(\lambda)\cap I)\geq\delta m(I).$$
然后固定 $1/2<\delta<1$，并继续论证。（原文随后使用 $2\delta-1>1/2$；为使该不等式成立，此处取 $3/4<\delta<1$，原文对 $\delta$ 的下界写得较弱，详见工作日志。）固定此 $\delta$ 后，令下文所用的 $\epsilon=m(I)(1-\delta)$。接着选取使 (15) 成立的 $\ell,i,i'$；由于 $\lambda\in\Lambda$，这样的指标确实存在。

现在考虑两个比例为 $4^{-\ell}$ 的相似变换，它们分别将 $K(\lambda)$ 映到 $K_i^\ell(\lambda)$ 与 $K_{i'}^\ell(\lambda)$。它们将区间 $I$ 分别映到相应区间 $I_i$ 和 $I_{i'}$，且
$$m(I_i)=m(I_{i'})=4^{-\ell}m(I).$$
此外，
$$m(K_i^\ell\cap I_i)\geq\delta m(I_i),\qquad m(K_{i'}^\ell\cap I_{i'})\geq\delta m(I_{i'}).$$
又由 (15)，$I_{i'}=I_i+\tau(\lambda)$，且 $|\tau(\lambda)|\leq\epsilon4^{-\ell}$。于是
$$m(I_i\cap I_{i'})\geq m(I_i)-|\tau(\lambda)|\geq4^{-\ell}m(I)-\epsilon4^{-\ell}=\delta m(I_i),$$
因为 $\epsilon4^{-\ell}=(1-\delta)m(I_i)$。因此 $m(I_i-(I_i\cap I_{i'}))\leq(1-\delta)m(I_i)$，并且
$$\begin{aligned}m(K_i^\ell\cap I_i\cap I_{i'})&\geq m(K_i^\ell\cap I_i)-m(I_i-(I_i\cap I_{i'}))\\&\geq(2\delta-1)m(I_i)>\frac12m(I_i)\geq\frac12m(I_i\cap I_{i'}).\end{aligned}$$
所以 $m(K_i^\ell\cap I_i\cap I_{i'})>\frac12m(I_i\cap I_{i'})$；将 $i$ 换成 $i'$ 也有相同结论。因此 $m(K_i^\ell\cap K_{i'}^\ell)>0$。这与分解 (8) 以及对每个 $i$ 都有 $m(K_i^\ell)=4^{-\ell}m(K)$ 相矛盾。于是对每个 $\lambda\in\Lambda$，都有 $m(K(\lambda))=0$，定理 4.12 得证。$\square$
