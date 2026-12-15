---
title: Real Analysis 第四章 5 线性变换
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 22
---

# 4 Hilbert 空间：导论

## 5 线性变换

Hilbert 空间分析主要关注其线性变换。前面已遇到两类这样的变换：酉映射和正交投影。本章还将较详细地讨论另外两类重要变换：“线性泛函”与“紧算子”，尤其是其中的对称算子。

设 $\mathcal H_1$、$\mathcal H_2$ 是两个 Hilbert 空间。若映射 $T:\mathcal H_1\to\mathcal H_2$ 满足对所有标量 $a,b$ 及 $f,g\in\mathcal H_1$，
$$
T(af+bg)=aT(f)+bT(g),
$$
则称其为**线性变换**（也称线性算子或算子）。显然，线性算子满足 $T(0)=0$。

若存在 $M>0$，使线性算子 $T:\mathcal H_1\to\mathcal H_2$ 满足
$$
\tag{6}
\|T(f)\|_{\mathcal H_2}\le M\|f\|_{\mathcal H_1},
$$
则称 $T$ **有界**。$T$ 的范数记为 $\|T\|_{\mathcal H_1\to\mathcal H_2}$，或简记为 $\|T\|$，定义为满足 (6) 的所有 $M$ 的下确界：
$$
\|T\|=\inf M.
$$
一个平凡例子是恒等算子 $I$，其中 $I(f)=f$。显然它是酉算子，也是投影，并且 $\|I\|=1$。下文若不会造成混淆，通常省略 Hilbert 空间元素范数的下标。

**引理 5.1**：$\|T\|=\sup\{|(Tf,g)|:\|f\|\le1,\ \|g\|\le1\}$，其中 $f\in\mathcal H_1$、$g\in\mathcal H_2$。

*证明*：若 $\|T\|\le M$，由 Cauchy–Schwarz 不等式，
$$
|(Tf,g)|\le M\quad\text{只要}\quad \|f\|\le1\text{ 且 }\|g\|\le1;
$$
因此
$$
\sup\{|(Tf,g)|:\|f\|\le1,\ \|g\|\le1\}\le\|T\|.
$$
反过来，若该上确界不超过 $M$，则断言对所有 $f$ 都有 $\|Tf\|\le M\|f\|$。若 $f=0$ 或 $Tf=0$，结论显然。否则令 $f'=f/\|f\|$、$g'=Tf/\|Tf\|$，二者范数均为 $1$，故由假设
$$
|(Tf',g')|\le M.
$$
但 $|(Tf',g')|=\|Tf\|/\|f\|$，所以 $\|Tf\|\le M\|f\|$，引理得证。

若 $f_n\to f$ 时 $T(f_n)\to T(f)$，则称线性变换 $T$ 连续。由线性可知，$T$ 在 $\mathcal H_1$ 上处处连续，当且仅当它在原点连续。事实上，有界与连续这两个条件等价。

**命题 5.2**：线性算子 $T:\mathcal H_1\to\mathcal H_2$ 有界，当且仅当它连续。

*证明*：若 $T$ 有界，则 $\|T(f)-T(f_n)\|_{\mathcal H_2}\le M\|f-f_n\|_{\mathcal H_1}$，故 $T$ 连续。反过来，设 $T$ 连续但无界。则对每个 $n$，存在 $f_n\ne0$，使 $\|T(f_n)\|\ge n\|f_n\|$。令 $g_n=f_n/(n\|f_n\|)$，则 $\|g_n\|=1/n$，所以 $g_n\to0$。由 $T$ 在 $0$ 处连续，$T(g_n)\to0$，这与 $\|T(g_n)\|\ge1$ 矛盾。命题得证。

本章余下部分假设所有线性算子都有界，因而连续。值得回忆的是，有限维 Hilbert 空间之间的任一线性算子必连续。

### 5.1 线性泛函与 Riesz 表示定理

线性泛函 $\ell$ 是从 Hilbert 空间 $\mathcal H$ 到其标量域的线性变换；不妨设标量域为复数域，即
$$
\ell:\mathcal H\to\mathbb C.
$$
当然，把 $\mathbb C$ 看作带有标准范数（绝对值）的 Hilbert 空间。Hilbert 空间上的内积给出线性泛函的一个自然例子：固定 $g\in\mathcal H$，映射
$$
\ell(f)=(f,g)
$$
是线性的，并由 Cauchy–Schwarz 不等式可知有界。事实上，
$$
|(f,g)|\le M\|f\|,\quad\text{其中 }M=\|g\|.
$$
此外，$\ell(g)=M\|g\|$，故 $\|\ell\|=\|g\|$。令人瞩目的是，这个例子涵盖了全部情形：Hilbert 空间上的每个连续线性泛函都由内积给出。这就是所谓的 Riesz 表示定理。

**定理 5.3**：设 $\ell$ 是 Hilbert 空间 $\mathcal H$ 上的连续线性泛函。则存在唯一的 $g\in\mathcal H$，使得
$$
\ell(f)=(f,g)\quad\text{对所有 }f\in\mathcal H.
$$
此外，$\|\ell\|=\|g\|$。

*证明*：考虑 $\mathcal H$ 的子空间
$$
S=\{f\in\mathcal H:\ell(f)=0\}.
$$
由于 $\ell$ 连续，称为 $\ell$ 的零空间的子空间 $S$ 是闭的。若 $S=\mathcal H$，则 $\ell=0$，取 $g=0$ 即可。否则 $S^\perp$ 非平凡，可取 $h\in S^\perp$ 且 $\|h\|=1$。据此令 $g=\overline{\ell(h)}\,h$。再令 $u=\ell(f)h-\ell(h)f$，则 $u\in S$，故 $(u,h)=0$。于是
$$
0=(\ell(f)h-\ell(h)f,h)=\ell(f)(h,h)-(f,\overline{\ell(h)}h).
$$
由于 $(h,h)=1$，得到 $\ell(f)=(f,g)$，所求表示成立。

这里记录一个稍后要用的注记。设 $\mathcal H_0$ 是预 Hilbert 空间，其完备化为 $\mathcal H$。若 $\ell_0$ 是 $\mathcal H_0$ 上的有界线性泛函，即对所有 $f\in\mathcal H_0$，$|\ell_0(f)|\le M\|f\|$，则 $\ell_0$ 可延拓为 $\mathcal H$ 上的有界线性泛函 $\ell$，且对所有 $f\in\mathcal H$，$|\ell(f)|\le M\|f\|$。此延拓也唯一。事实上，只要向量 $f_n\in\mathcal H_0$ 且 $f_n\to f\in\mathcal H$，$\{\ell_0(f_n)\}$ 就是 Cauchy 列。因此可定义 $\ell(f)=\lim_{n\to\infty}\ell_0(f_n)$。所述性质立即可验证。（这是下一章延拓引理 1.3 的一个特例。）

### 5.2 伴随算子

Riesz 表示定理的第一个应用，是确定线性变换的“伴随算子”是否存在。

**命题 5.4**：设 $T:\mathcal H\to\mathcal H$ 是有界线性变换。存在唯一的 $\mathcal H$ 上有界线性变换 $T^*$，使得：

(i) $(Tf,g)=(f,T^*g)$；

(ii) $\|T\|=\|T^*\|$；

(iii) $(T^*)^*=T$。

满足以上条件的线性算子 $T^*:\mathcal H\to\mathcal H$ 称为 $T$ 的**伴随算子**。

为证明满足 (i) 的算子存在，固定 $g\in\mathcal H$，定义线性泛函 $\ell=\ell_g$：
$$
\ell(f)=(Tf,g).
$$
它是有界的。事实上，由于 $T$ 有界，有 $\|Tf\|\le M\|f\|$；故由 Cauchy–Schwarz 不等式，
$$
|\ell(f)|\le\|Tf\|\,\|g\|\le B\|f\|,
$$
其中 $B=M\|g\|$。因此由 Riesz 表示定理，存在唯一 $h\in\mathcal H$（记为 $h=h_g$），使得
$$
\ell(f)=(f,h).
$$
定义 $T^*g=h$，容易验证映射 $T^*:g\mapsto h$ 是线性的且满足 (i)。

由 (i) 和引理 5.1 立即得到 $\|T\|=\|T^*\|$：
$$
\begin{aligned}
\|T\|&=\sup\{|(Tf,g)|:\|f\|\le1,\ \|g\|\le1\}\\
&=\sup\{|(f,T^*g)|:\|f\|\le1,\ \|g\|\le1\}=\|T^*\|.
\end{aligned}
$$
为证 (iii)，注意对所有 $f,g$，$(Tf,g)=(f,T^*g)$ 当且仅当 $(T^*f,g)=(f,Tg)$；这可通过取复共轭并交换 $f,g$ 的角色看出。

再记录几条补充说明。

(a) 特别地，若 $T=T^*$，则称 $T$ 为**对称算子**。此时
$$
\tag{7}
\|T\|=\sup_{\|f\|=1}|(Tf,f)|.
$$
这应与适用于任意线性算子的引理 5.1 对照。为证明 (7)，令 $M=\sup_{\|f\|=1}|(Tf,f)|$。由引理 5.1，显然 $M\le\|T\|$。反过来，对 $f,g\in\mathcal H$，容易验证下述“极化”恒等式：
$$
\begin{aligned}
(Tf,g)=\frac14[&(T(f+g),f+g)-(T(f-g),f-g)\\
&+i(T(f+ig),f+ig)-i(T(f-ig),f-ig)].
\end{aligned}
$$
对任意 $h\in\mathcal H$，由于 $T=T^*$，$(Th,h)$ 为实数；事实上，$(Th,h)=(h,T^*h)=(h,Th)=\overline{(Th,h)}$。
因此
$$
\operatorname{Re}(Tf,g)=\frac14\bigl[(T(f+g),f+g)-(T(f-g),f-g)\bigr].
$$
现在 $|(Th,h)|\le M\|h\|^2$，故 $|\operatorname{Re}(Tf,g)|\le\frac M4\bigl(\|f+g\|^2+\|f-g\|^2\bigr)$；再由平行四边形恒等式 (4)，
$$
|\operatorname{Re}(Tf,g)|\le\frac M2\bigl(\|f\|^2+\|g\|^2\bigr).
$$
所以若 $\|f\|\le1$ 且 $\|g\|\le1$，则 $|\operatorname{Re}(Tf,g)|\le M$。一般情形下，在最后一个不等式中以 $e^{i\theta}g$ 替换 $g$，可得只要 $\|f\|\le1$、$\|g\|\le1$，就有 $|(Tf,g)|\le M$。再次应用引理 5.1，得到 $\|T\|\le M$，这就证明了 (7)。

(b) 若 $T$、$S$ 都是 $\mathcal H$ 到自身的有界线性变换，则它们的乘积 $TS$ 也是有界线性变换，其中 $(TS)(f)=T(S(f))$。此外，自动有 $(TS)^*=S^*T^*$；事实上，$(TSf,g)=(Sf,T^*g)=(f,S^*T^*g)$。

(c) 还可以看到 Hilbert 空间上的线性变换与相应半双线性型之间有自然联系。先设 $T$ 是 $\mathcal H$ 上的有界算子，定义相应的半双线性型 $B$ 为
$$
\tag{8}
B(f,g)=(Tf,g).
$$
注意 $B$ 关于 $f$ 线性，关于 $g$ 共轭线性。此外，由 Cauchy–Schwarz 不等式，$|B(f,g)|\le M\|f\|\,\|g\|$，其中 $M=\|T\|$。反过来，若 $B$ 关于 $f$ 线性、关于 $g$ 共轭线性，且满足 $|B(f,g)|\le M\|f\|\,\|g\|$，则存在唯一线性变换 $T$，使 (8) 成立，且 $M=\|T\|$。这可用命题 5.4 的论证证明，细节留给读者。

### 5.3 例子

介绍了 Hilbert 空间的基本事实后，暂且离开主线，简要回顾该理论早期发展的一些背景。一个颇受关注的动机问题是研究微分算子 $L$ 的“特征函数展开”。一种特殊情形是 Sturm–Liouville 算子：它作用在 $\mathbb R$ 的区间 $[a,b]$ 上，并定义为
$$
L=\frac{d^2}{dx^2}-q(x),
$$
其中 $q$ 是给定的实值函数。问题是如何用特征函数 $\varphi$ 展开一个“任意”函数；这里的特征函数是满足 $L(\varphi)=\mu\varphi$（某个 $\mu\in\mathbb R$）的函数。经典例子是 Fourier 级数：在区间 $[-\pi,\pi]$ 上取 $L=d^2/dx^2$，每个指数函数 $e^{inx}$ 都是 $L$ 的特征函数，对应的特征值为 $\mu=-n^2$。

在“正则”情形下把问题精确化后，可考虑 $L^2([a,b])$ 上的相关“积分算子” $T$，定义为
$$
T(f)(x)=\int_a^bK(x,y)f(y)\,dy,
$$
且对适当的 $f$ 满足
$$
LT(f)=f.
$$
使 $T$ 的研究变得可行的一个关键特征，是它具有某种紧性。下面转向这些概念的定义与阐述，并先介绍 Hilbert 空间上两类相关算子的例子。

**无限对角矩阵**

设 $\{\varphi_k\}_{k=1}^{\infty}$ 是 $\mathcal H$ 的标准正交基。若线性变换 $T:\mathcal H\to\mathcal H$ 满足
$$
T(\varphi_k)=\lambda_k\varphi_k,\quad\text{其中对所有 }k,\ \lambda_k\in\mathbb C,
$$
则称 $T$ 关于该基对角化。

一般地，若非零元素 $\varphi$ 满足 $T\varphi=\lambda\varphi$，则称 $\varphi$ 为 $T$ 的**特征向量**，$\lambda$ 为相应的**特征值**。因此上面的 $\varphi_k$ 是 $T$ 的特征向量，$\lambda_k$ 是相应特征值。若
$$
f\sim\sum_{k=1}^{\infty}a_k\varphi_k\quad\text{则}\quad Tf\sim\sum_{k=1}^{\infty}a_k\lambda_k\varphi_k,
$$
数列 $\{\lambda_k\}$ 称为 $T$ 对应的**乘子序列**。在此情形下，容易验证：

• $\|T\|=\sup_k|\lambda_k|$。

• $T^*$ 对应乘子序列 $\{\overline{\lambda_k}\}$；因此 $T=T^*$ 当且仅当所有 $\lambda_k$ 都是实数。

• $T$ 是酉算子，当且仅当所有 $k$ 都有 $|\lambda_k|=1$。

• $T$ 是正交投影，当且仅当对所有 $k$，$\lambda_k=0$ 或 $1$。

作为特例，令 $\mathcal H=L^2([−\pi,\pi])$，并假设将每个 $f\in L^2([−\pi,\pi])$ 按周期延拓到 $\mathbb R$，即对所有 $x\in\mathbb R$，$f(x+2\pi)=f(x)$。取 $\varphi_k(x)=e^{ikx}$（$k\in\mathbb Z$）。对固定的 $h\in\mathbb R$，定义算子 $U_h$：
$$
U_h(f)(x)=f(x+h).
$$
它是酉算子，特征值为 $\lambda_k=e^{ikh}$。因此
$$
U_h(f)\sim\sum_{k=-\infty}^{\infty}a_k\lambda_ke^{ikx}\quad\text{若}\quad f\sim\sum_{k=-\infty}^{\infty}a_ke^{ikx}.
$$

**积分算子，特别是 Hilbert–Schmidt 算子**

令 $\mathcal H=L^2(\mathbb R^d)$。若可对 $f\in L^2(\mathbb R^d)$ 定义算子 $T:\mathcal H\to\mathcal H$：
$$
T(f)(x)=\int_{\mathbb R^d}K(x,y)f(y)\,dy,\quad\text{对 }f\in L^2(\mathbb R^d),
$$
则称 $T$ 为积分算子，$K$ 为其相应的核。

事实上，正是这类算子的可逆性问题，更准确地说，对给定 $g$，方程 $f-Tf=g$ 的可解性问题，开启了 Hilbert 空间的研究；这些方程当时称为“积分方程”。一般而言，有界线性变换未必能表示为（绝对收敛的）积分算子。不过有一个有趣的算子类满足此性质，且还有许多其他优良性质：Hilbert–Schmidt 算子，其核 $K$ 属于 $L^2(\mathbb R^d\times\mathbb R^d)$。

**命题 5.5**：设 $T$ 是 $L^2(\mathbb R^d)$ 上核为 $K$ 的 Hilbert–Schmidt 算子。

(i) 若 $f\in L^2(\mathbb R^d)$，则对几乎处处的 $x$，函数 $y\mapsto K(x,y)f(y)$ 可积。

(ii) 算子 $T$ 是从 $L^2(\mathbb R^d)$ 到自身的有界算子，并且
$$
\|T\|\le\|K\|_{L^2(\mathbb R^d\times\mathbb R^d)},
$$
其中 $\|K\|_{L^2(\mathbb R^d\times\mathbb R^d)}$ 表示 $K$ 在 $\mathbb R^d\times\mathbb R^d=\mathbb R^{2d}$ 上的 $L^2$ 范数。

(iii) 伴随算子 $T^*$ 的核为 $\overline{K(y,x)}$。

*证明*：由 Fubini 定理，对几乎处处的 $x$，函数 $y\mapsto|K(x,y)|^2$ 可积。因此 (i) 由 Cauchy–Schwarz 不等式直接得到。

为证明 (ii)，再次使用 Cauchy–Schwarz 不等式：
$$
\begin{aligned}
\left|\int K(x,y)f(y)\,dy\right|
&\le\int|K(x,y)|\,|f(y)|\,dy\\
&\le\left(\int|K(x,y)|^2\,dy\right)^{1/2}\left(\int|f(y)|^2\,dy\right)^{1/2}.
\end{aligned}
$$
将此式平方并对 $x$ 积分，得到
$$
\begin{aligned}
\|Tf\|_{L^2(\mathbb R^d)}^2
&\le\int\left(\int|K(x,y)|^2\,dy\int|f(y)|^2\,dy\right)dx\\
&=\|K\|_{L^2(\mathbb R^d\times\mathbb R^d)}^2\|f\|_{L^2(\mathbb R^d)}^2.
\end{aligned}
$$
最后，(iii) 由将 $(Tf,g)$ 写成二重积分并交换积分次序得出；根据 Fubini 定理，这样交换是允许的。

Hilbert–Schmidt 算子也可以类似地定义在 Hilbert 空间 $L^2(E)$ 上，其中 $E\subset\mathbb R^d$ 是可测集。命题 5.5 在这种情形下的类似结论留给读者表述并证明。Hilbert–Schmidt 算子还有一个重要性质：它们是紧算子。下面详细讨论这一性质。
