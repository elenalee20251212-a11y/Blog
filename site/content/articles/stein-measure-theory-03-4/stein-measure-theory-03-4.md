---
title: Real Analysis 第三章 4 可求长曲线与等周不等式
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 16
---

# 3 微分与积分

## 4 可求长曲线与等周不等式

下面进一步研究可求长曲线，首先考察曲线长度公式$$L=\int_a^b\bigl(x'(t)^2+y'(t)^2\bigr)^{1/2}\,dt,\quad (12)$$其中 $L$ 是由 $(x(t),y(t))$ 参数化的曲线的长度。我们已经知道，若连续函数 $x(t)$ 与 $y(t)$ 都是有界变差函数，则相应曲线可求长；但一个简单例子表明，公式 (12) 在此条件下未必成立。令 $x(t)=F(t)$、$y(t)=F(t)$，其中 $F$ 是 Cantor–Lebesgue 函数，$0\le t\le1$。这个参数化曲线描出从 $(0,0)$ 到 $(1,1)$ 的直线段，长度为 $\sqrt2$，然而几乎处处都有 $x'(t)=y'(t)=0$。

若再假设参数化的两个坐标函数绝对连续，表示长度 $L$ 的积分公式便成立。

**定理 4.1**：设 $(x(t),y(t))$ 是定义在 $a\le t\le b$ 上的曲线。若 $x(t)$ 与 $y(t)$ 都绝对连续，则该曲线可求长；若以 $L$ 表示其长度，则$$L=\int_a^b\bigl(x'(t)^2+y'(t)^2\bigr)^{1/2}\,dt.$$

注意，若 $F(t)=x(t)+iy(t)$ 绝对连续，则它自动有界变差，因而曲线可求长。恒等式 (12) 是下述命题的直接推论；对于绝对连续函数，该命题可视为第三节推论 3.7 的更精确版本。

**命题 4.2**：设复值函数 $F$ 在 $[a,b]$ 上绝对连续，则$$T_F(a,b)=\int_a^b|F'(t)|\,dt.$$

事实上，由定理 3.11，对 $[a,b]$ 的任意分割 $a=t_0<t_1<\cdots<t_N=b$，有

$$

\begin{aligned}
\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|
&=\sum_{j=1}^{N}\left|\int_{t_{j-1}}^{t_j}F'(t)\,dt\right|\\
&\le\sum_{j=1}^{N}\int_{t_{j-1}}^{t_j}|F'(t)|\,dt
=\int_a^b|F'(t)|\,dt.
\end{aligned}
$$

于是$$T_F(a,b)\le\int_a^b|F'(t)|\,dt.\quad (13)$$为证明反向不等式，任取 $\epsilon>0$。由第二章定理 2.4，可在 $[a,b]$ 上取阶梯函数 $g$，使 $F'=g+h$ 且 $\int_a^b|h(t)|\,dt<\epsilon$。令 $G(x)=\int_a^xg(t)\,dt$，$H(x)=\int_a^xh(t)\,dt$。则 $F=F(a)+G+H$，其中原书省略了常数 $F(a)$；常数不影响全变差，因此容易看出$$T_F(a,b)\ge T_G(a,b)-T_H(a,b).$$由 (13)，$T_H(a,b)<\epsilon$，故$$T_F(a,b)\ge T_G(a,b)-\epsilon.$$现在把区间 $[a,b]$ 分割为 $a=t_0<\cdots<t_N=b$，使阶梯函数 $g$ 在每个区间 $(t_{j-1},t_j)$ 上为常数。于是

$$

\begin{aligned}
T_G(a,b)&\ge\sum_{j=1}^{N}|G(t_j)-G(t_{j-1})|\\
&=\sum_{j=1}^{N}\left|\int_{t_{j-1}}^{t_j}g(t)\,dt\right|
=\sum_{j=1}^{N}\int_{t_{j-1}}^{t_j}|g(t)|\,dt
=\int_a^b|g(t)|\,dt.
\end{aligned}
$$

由于 $\int_a^b|g(t)|\,dt\ge\int_a^b|F'(t)|\,dt-\epsilon$，所以$$T_F(a,b)\ge\int_a^b|F'(t)|\,dt-2\epsilon,$$令 $\epsilon\to0$ 即得命题，也得定理 4.1。

任一曲线（视为映射 $t\mapsto z(t)$ 的像）事实上都可以有许多不同的参数化。不过，可求长曲线有一个与之关联的唯一自然参数化，即弧长参数化。令 $L(A,B)$ 表示第 3.1 节中的长度函数，对 $t\in[a,b]$ 置 $s=s(t)=L(a,t)$。弧长 $s(t)$ 是连续增函数，将 $[a,b]$ 映到 $[0,L]$，其中 $L$ 是曲线长度。现在定义曲线的弧长参数化 $\widetilde z(s)=\widetilde x(s)+i\widetilde y(s)$：若 $s=s(t)$，则令 $\widetilde z(s)=z(t)$。此定义在 $[0,L]$ 上良定，因为若 $s(t_1)=s(t_2)$ 且 $t_1<t_2$，则 $z(t)$ 在 $[t_1,t_2]$ 上不变，从而 $z(t_1)=z(t_2)$。此外，对任意 $s_1,s_2\in[0,L]$，都有 $|\widetilde z(s_1)-\widetilde z(s_2)|\le|s_1-s_2|$：左端是曲线上两点间距离，右端是连接这两点的曲线段长度。当 $s$ 从 $0$ 变到 $L$ 时，$\widetilde z(s)$ 按照原来的次序描出与 $z(t)$ 相同的点集。

**定理 4.3**：设 $(x(t),y(t))$（$a\le t\le b$）是长度为 $L$ 的可求长曲线，并考虑上面所述的弧长参数化 $\widetilde z(s)=(\widetilde x(s),\widetilde y(s))$。则 $\widetilde x$ 与 $\widetilde y$ 绝对连续，几乎处处有 $|\widetilde z'(s)|=1$，且$$L=\int_0^L\bigl(\widetilde x'(s)^2+\widetilde y'(s)^2\bigr)^{1/2}\,ds.$$

*证明*：由 $|\widetilde z(s_1)-\widetilde z(s_2)|\le|s_1-s_2|$，立即可知 $\widetilde z(s)$ 绝对连续，因而几乎处处可微；同一不等式也说明几乎处处 $|\widetilde z'(s)|\le1$。按定义，$\widetilde z$ 的全变差为 $L$，由前一定理，$L=\int_0^L|\widetilde z'(s)|\,ds$。只有当几乎处处 $|\widetilde z'(s)|=1$ 时，这个恒等式才可能成立。

### 4.1* 曲线的 Minkowski 容度

下面给出的等周不等式证明关键地依赖曲线的 Minkowski 容度这一概念。这个概念本身也有意义；特别是，曲线可求长等价于其 Minkowski 容度有限，而且该容度等于曲线长度。

先给出几个定义。若曲线由 $z(t)=(x(t),y(t))$ 参数化（$a\le t\le b$），并且映射 $t\mapsto z(t)$ 在 $[a,b]$ 上为单射，则称曲线为**简单曲线**。若该映射在 $[a,b)$ 上为单射，且 $z(a)=z(b)$，则称为**闭简单曲线**。更一般地，若该映射在 $[a,b]$ 去掉有限多个点后为单射，则称曲线为**准简单曲线**（见图 8）。记曲线 $z(t)$ 在 $a\le t\le b$ 时描出的点集为 $\Gamma=\{z(t):a\le t\le b\}$。对任一紧集 $K\subset\mathbb R^2$（下文取 $K=\Gamma$），记 $K^\delta$ 为所有到 $K$ 的距离严格小于 $\delta$ 的点组成的开集，即$$K^\delta=\{x\in\mathbb R^2:d(x,K)<\delta\}.$$

![准简单曲线](images/第三章-图8.png)

图 8：一条准简单曲线。

![曲线及其邻域](images/第三章-图9.png)

图 9：曲线 $\Gamma$ 及集合 $\Gamma^\delta$。

若极限$$\lim_{\delta\to0}\frac{m(K^\delta)}{2\delta}$$存在，则称集合 $K$ 具有 Minkowski 容度（Minkowski content）<sup>7</sup>；此时记其为 $\mathcal M(K)$。

<sup>7</sup> 这是一维 Minkowski 容度；其变体见练习 28 以及下面的第七章。

**定理 4.4**：设 $\Gamma=\{z(t):a\le t\le b\}$ 是准简单曲线。$\Gamma$ 的 Minkowski 容度存在，当且仅当 $\Gamma$ 可求长。若成立，且曲线长度为 $L$，则 $\mathcal M(\Gamma)=L$。

为证明定理，对任一紧集 $K$ 还定义$$\mathcal M^*(K)=\limsup_{\delta\to0}\frac{m(K^\delta)}{2\delta},\qquad \mathcal M_*(K)=\liminf_{\delta\to0}\frac{m(K^\delta)}{2\delta},$$两者都取扩展非负实数值。当然 $\mathcal M_*(K)\le \mathcal M^*(K)$。Minkowski 容度存在，等价于 $\mathcal M^*(K)<\infty$ 且 $\mathcal M_*(K)=\mathcal M^*(K)$；两者的公共值即为 $\mathcal M(K)$。刚才陈述的定理由下面涉及 $\mathcal M^*(K)$ 和 $\mathcal M_*(K)$ 的两个命题推出。第一个命题如下。

**命题 4.5**：设 $\Gamma=\{z(t):a\le t\le b\}$ 是准简单曲线。若 $\mathcal M_*(\Gamma)<\infty$，则曲线可求长；若其长度为 $L$，则$$L\le \mathcal M_*(\Gamma).$$

证明依赖下面这个简单观察。

**引理 4.6**：设 $\Gamma=\{z(t):a\le t\le b\}$ 是任意曲线，$\Delta=|z(b)-z(a)|$ 是其端点间距离，则 $m(\Gamma^\delta)\ge2\delta\Delta$。

*证明*：距离和 Lebesgue 测度在平移与旋转下不变（参见第一章第三节和第二章问题 4），故可作适当的平移与旋转。于是可设曲线端点位于 $x$ 轴上，即 $z(a)=(A,0)$、$z(b)=(B,0)$，其中 $A<B$，且 $\Delta=B-A$；若 $A=B$，结论显然成立。由 $x(t)$ 的连续性，对每个 $x\in[A,B]$ 都存在 $\bar t\in[a,b]$ 使 $x=x(\bar t)$。点 $\overline Q=(x(\bar t),y(\bar t))\in\Gamma$，所以 $\Gamma^\delta$ 包含一条与 $y$ 轴平行、以 $\overline Q$ 为中心且长度为 $2\delta$ 的线段。换言之，截面 $(\Gamma^\delta)_x$ 包含区间 $(y(\bar t)-\delta,y(\bar t)+\delta)$，故 $m_1((\Gamma^\delta)_x)\ge2\delta$，其中 $m_1$ 是一维 Lebesgue 测度。由 Fubini 定理，$$m(\Gamma^\delta)=\int_{\mathbb R}m_1((\Gamma^\delta)_x)\,dx\ge\int_A^Bm_1((\Gamma^\delta)_x)\,dx\ge2\delta(B-A)=2\delta\Delta,$$引理得证（见图 10）。

![引理 4.6 中的情形](images/第三章-图10.png)

图 10：引理 4.6 中的情形。

现在证明命题。先设曲线是简单曲线。令 $P$ 是区间 $[a,b]$ 的任一分割 $a=t_0<t_1<\cdots<t_N=b$，$L_P$ 表示对应折线的长度，即$$L_P=\sum_{j=1}^{N}|z(t_j)-z(t_{j-1})|.$$

对任意 $\epsilon>0$，由 $t\mapsto z(t)$ 的连续性，可取 $N$ 个适当的闭子区间 $I_j=[a_j,b_j]\subset(t_{j-1},t_j)$，使$$\sum_{j=1}^{N}|z(b_j)-z(a_j)|\ge L_P-\epsilon.$$记曲线段 $\Gamma_j=\{z(t):t\in I_j\}$。因为闭区间 $I_1,\ldots,I_N$ 两两不交，且曲线简单，紧集 $\Gamma_1,\ldots,\Gamma_N$ 两两不交。又有 $\Gamma\supset\bigcup_{j=1}^N\Gamma_j$，故 $\Gamma^\delta\supset\bigcup_{j=1}^N(\Gamma_j)^\delta$。当 $\delta$ 充分小时，$(\Gamma_j)^\delta$ 仍两两不交。因此，对这些 $\delta$，将引理应用于每个 $\Gamma_j$，得$$m(\Gamma^\delta)\ge\sum_{j=1}^{N}m((\Gamma_j)^\delta)\ge2\delta\sum_{j=1}^{N}|z(b_j)-z(a_j)|.$$于是 $m(\Gamma^\delta)/(2\delta)\ge L_P-\epsilon$。令 $\delta\to0$，得 $\mathcal M_*(\Gamma)\ge L_P-\epsilon$。由于此不等式对所有分割 $P$ 及所有 $\epsilon>0$ 都成立，曲线可求长，且其长度不超过 $\mathcal M_*(\Gamma)$。准简单曲线的证明类似，只需将所取分割加细，使那些有限多个点也成为分割点；在去掉这些点的补集上，映射 $t\mapsto z(t)$ 是单射。细节留给读者。

反方向的命题如下。

**命题 4.7**：设 $\Gamma=\{z(t):a\le t\le b\}$ 是长度为 $L$ 的可求长曲线，则$$\mathcal M^*(\Gamma)\le L.$$

$\mathcal M^*(\Gamma)$ 与 $L$ 显然不依赖所用的参数化；由于曲线可求长，以下使用弧长参数化较为方便。将曲线写成 $z(s)=(x(s),y(s))$，其中 $0\le s\le L$；此时 $z(s)$ 绝对连续，且几乎处处有 $|z'(s)|=1$。

先固定 $0<\epsilon<1$。可以找到可测集 $E_\epsilon\subset\mathbb R$ 和正数 $r_\epsilon$，使 $m(E_\epsilon)<\epsilon$，并且$$\sup_{0<|h|<r_\epsilon}\left|\frac{z(s+h)-z(s)}{h}-z'(s)\right|<\epsilon\quad\text{对所有 }s\in[0,L]\setminus E_\epsilon.\quad (14)$$

事实上，对每个整数 $n$，令$$F_n(s)=\sup_{0<|h|<1/n}\left|\frac{z(s+h)-z(s)}{h}-z'(s)\right|,$$其中将 $z(s)$ 延拓到 $[0,L]$ 之外：$s<0$ 时令 $z(s)=z(0)$，$s>L$ 时令 $z(s)=z(L)$。由于 $z(s)$ 连续，定义 $F_n(s)$ 时对 $h$ 取上确界可改为对可数多个可测函数取上确界，因此每个 $F_n$ 都可测。又 $F_n(s)\to0$ 对几乎处处的 $s\in[0,L]$ 成立。（原书此处印作 $s\in[a,b]$，但弧长参数的定义域是 $[0,L]$，故这里按上下文校正。）由 Egorov 定理，该收敛在某个集合 $E_\epsilon$ 的补集上一致，且 $m(E_\epsilon)<\epsilon$；取充分大的 $n$ 并令 $r_\epsilon=1/n$，即可得到 (14)。以下不妨假设对每个 $s\notin E_\epsilon$，$z'(s)$ 存在且 $|z'(s)|=1$。

现取 $0<\rho<r_\epsilon$（并令 $\rho<1$），把区间 $[0,L]$ 分成连续相接的闭区间，每个区间长为 $\rho$，最后一个区间的长度可以不超过 $\rho$。所得区间总数 $N\le L/\rho+1$，记为 $I_1,I_2,\ldots,I_N$。把它们分成两类：若 $I_j\not\subset E_\epsilon$，称其为“好”区间；若 $I_j\subset E_\epsilon$，称其为“坏”区间。因此坏区间的并包含于 $E_\epsilon$，测度小于 $\epsilon$。

显然 $[0,L]\subset\bigcup_{j=1}^NI_j$。记 $\Gamma_j=\{z(s):s\in I_j\}$，则 $\Gamma=\bigcup_{j=1}^N\Gamma_j$，从而 $\Gamma^\delta=\bigcup_{j=1}^N(\Gamma_j)^\delta$，并且 $m(\Gamma^\delta)\le\sum_{j=1}^Nm((\Gamma_j)^\delta)$。

先估计好区间对 $m((\Gamma_j)^\delta)$ 的贡献。设好区间 $I_j=[a_j,b_j]$；存在 $s_0\in I_j$ 且 $s_0\notin E_\epsilon$，所以 (14) 对 $s=s_0$ 成立。适当平移、旋转坐标系后，可设 $z(s_0)=0$ 且 $z'(s_0)=1$。以下仍用 $z(s)$ 与 $\Gamma_j$ 表示变换后的曲线段（见图 11）。

![好区间上曲线邻域的估计](images/第三章-图11.png)

图 11：对好区间 $I_j$ 上 $m((\Gamma_j)^\delta)$ 的估计。

当 $h$ 遍历区间 $[a_j-s_0,b_j-s_0]$ 时，$s_0+h$ 遍历 $I_j=[a_j,b_j]$。由构造有 $|h|\le\rho<r_\epsilon$，且由 (14)，$|z(s_0+h)-h|<\epsilon|h|$。因此 $\Gamma_j$ 包含在矩形$$[a_j-s_0-\epsilon\rho,\ b_j-s_0+\epsilon\rho]\times[-\epsilon\rho,\epsilon\rho]$$中。于是 $(\Gamma_j)^\delta$ 包含在矩形$$[a_j-s_0-\epsilon\rho-\delta,\ b_j-s_0+\epsilon\rho+\delta] \times[-\epsilon\rho-\delta,\ \epsilon\rho+\delta]$$中，其面积不超过 $(\rho+2\epsilon\rho+2\delta)(2\epsilon\rho+2\delta)$。由于 $\epsilon\le1$，故$$m((\Gamma_j)^\delta)\le2\delta\rho+O(\epsilon\delta\rho+\delta^2+\epsilon\rho^2),\quad (15)$$其中 $O$ 中的常数与 $\epsilon,\delta,\rho$ 无关。这就是好区间所需的估计。

对其余区间，利用 $|z(s)-z(s')|\le|s-s'|$ 对所有 $s,s'$ 成立。因此每个 $\Gamma_j$ 都包含在半径为 $\rho$ 的圆盘中，$(\Gamma_j)^\delta$ 则包含在半径为 $\rho+\delta$ 的圆盘中，从而有粗略估计$$m((\Gamma_j)^\delta)=O(\delta^2+\rho^2).\quad (16)$$

对好区间求和（其数目至多为 $L/\rho+1$），再对坏区间应用 (16)。坏区间至多有 $\epsilon/\rho+1$ 个，因为它们的并包含在测度小于 $\epsilon$ 的 $E_\epsilon$ 中。综上，$$m(\Gamma^\delta)\le2\delta L+2\delta\rho+O(\epsilon\delta+\delta^2/\rho+\epsilon\rho)+O\bigl((\epsilon/\rho+1)(\delta^2+\rho^2)\bigr),$$故

$$

\begin{aligned}
\frac{m(\Gamma^\delta)}{2\delta}&\le L+O\left(\rho+\epsilon+\frac{\delta}{\rho}+\frac{\epsilon\rho}{\delta}+\frac{\epsilon\delta}{\rho}+\delta+\frac{\rho^2}{\delta}\right)\\
&\le L+O\left(\rho+\epsilon+\frac{\delta}{\rho}+\frac{\epsilon\rho}{\delta}+\frac{\rho^2}{\delta}\right),
\end{aligned}
$$

第二个不等式用到了 $\epsilon<1$ 和 $\rho<1$。为使 $\delta\to0$ 时估计有效，$\rho$ 需大致与 $\delta$ 同阶；可取 $\rho=\delta/\epsilon^{1/2}$。固定此取值，并限制 $0<\delta<\epsilon^{1/2}r_\epsilon$，则自动有 $\rho<r_\epsilon$，可应用 (14)。代入上式，得$$\frac{m(\Gamma^\delta)}{2\delta}\le L+O\left(\frac{\delta}{\epsilon^{1/2}}+\epsilon+\epsilon^{1/2}+\frac{\delta}{\epsilon}\right).$$因此$$\limsup_{\delta\to0}\frac{m(\Gamma^\delta)}{2\delta}\le L+O(\epsilon+\epsilon^{1/2}).$$再令 $\epsilon\to0$，即得所需结论 $\mathcal M^*(\Gamma)\le L$，命题及定理的证明完成。

### 4.2* 等周不等式

平面等周不等式实质上说明：在所有给定长度的曲线中，圆所围成的面积最大。第一册中已经出现过这个定理的一个简单形式。那里的证明简洁优美，但有若干不足：定理中的“面积”通过一种技术性办法间接定义，而且结论范围有限，只适用于相当光滑的曲线。现在我们弥补这些缺陷，证明一个一般版本。

设 $\Omega\subset\mathbb R^2$ 是有界开集，其边界 $\partial\Omega=\overline\Omega-\Omega$ 是一条长度为 $\ell(\Gamma)$ 的可求长曲线 $\Gamma$。我们不要求 $\Gamma$ 是闭简单曲线。等周定理断言如下。

**定理 4.8**：$4\pi m(\Omega)\le\ell(\Gamma)^2$。

*证明*：对每个 $\delta>0$，定义外集$$\Omega_+(\delta)=\{x\in\mathbb R^2:d(x,\overline\Omega)<\delta\}.$$以及内集$$\Omega_-(\delta)=\{x\in\mathbb R^2:d(x,\Omega^c)\ge\delta\}.$$于是 $\Omega_-(\delta)\subset\Omega\subset\Omega_+(\delta)$。记 $\Gamma^\delta=\{x:d(x,\Gamma)<\delta\}$，则$$\Omega_+(\delta)=\Omega_-(\delta)\cup\Gamma^\delta,\quad (17)$$且这个并是不交并。此外，令 $D(\delta)$ 为以原点为中心、半径为 $\delta$ 的开圆盘，即 $D(\delta)=\{x\in\mathbb R^2:|x|<\delta\}$，显然有$$\begin{cases} \Omega_+(\delta)\supset\Omega+D(\delta),\\ \Omega\supset\Omega_-(\delta)+D(\delta). \end{cases}\quad (18)$$

![外邻域、区域与内邻域](images/第三章-图12.png)

图 12：集合 $\Omega$、$\Omega_-(\delta)$ 与 $\Omega_+(\delta)$。

将第一章定理 5.1 的 Brunn–Minkowski 不等式用于第一个包含关系，得到$$m(\Omega_+(\delta))\ge\bigl(m(\Omega)^{1/2}+m(D(\delta))^{1/2}\bigr)^2.$$

由于 $m(D(\delta))=\pi\delta^2$（这个标准公式在上一章练习 14 中证明），且 $ (A+B)^2\ge A^2+2AB$ 对正数 $A,B$ 成立，故$$m(\Omega_+(\delta))\ge m(\Omega)+2\pi^{1/2}\delta\,m(\Omega)^{1/2}.$$类似地，利用 (18) 中第二个包含关系，有 $m(\Omega)\ge m(\Omega_-(\delta))+2\pi^{1/2}\delta\,m(\Omega_-(\delta))^{1/2}$，从而$$-m(\Omega_-(\delta))\ge-m(\Omega)+2\pi^{1/2}\delta\,m(\Omega_-(\delta))^{1/2}.$$由 (17)，$$m(\Gamma^\delta)=m(\Omega_+(\delta))-m(\Omega_-(\delta)).$$结合上述不等式，$$m(\Gamma^\delta)\ge2\pi^{1/2}\delta\bigl(m(\Omega)^{1/2}+m(\Omega_-(\delta))^{1/2}\bigr).$$两边除以 $2\delta$，再令 $\delta\to0$ 取上极限。由于 $\Omega_-(\delta)\nearrow\Omega$，得到$$\mathcal M^*(\Gamma)\ge\pi^{1/2}\bigl(2m(\Omega)^{1/2}\bigr).$$然而由命题 4.7，$\ell(\Gamma)\ge \mathcal M^*(\Gamma)$，所以$$\ell(\Gamma)\ge2\pi^{1/2}m(\Omega)^{1/2},$$定理得证。

注记。即使不假设边界是（可求长的）曲线，也有类似结论。事实上，上述证明说明，对任意边界为 $\Gamma$ 的有界开集 $\Omega$，都有$$4\pi m(\Omega)\le \mathcal M^*(\Gamma)^2.$$
